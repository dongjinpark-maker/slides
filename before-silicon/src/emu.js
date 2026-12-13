'use strict';
/* emu.js — 이 페이지 안에서 도는 아주 작은 AArch64 인터프리터.
   발표에 나오는 두 프로그램이 쓰는 명령 아홉 가지만 안다. QEMU가 하는 일의 축소판:
   명령을 읽고, 풀고, 실행하고, 메모리 접근이 RAM이 아니면 장치 모델의 함수를 부른다. */
const Emu = (() => {
  const sx = (v, bits) => (v & (1 << (bits - 1)) ? v - (1 << bits) : v);   // 부호 확장 (bits ≤ 26)

  function Machine() {
    const m = {
      x: new Array(32).fill(0), pc: 0, halted: false, steps: 0,
      ram: new Uint8Array(0x1000), ramBase: 0x40080000,
      devs: [],     // {base, size, name, read(off), write(off, v)}
      last: null,   // 마지막으로 실행한 명령의 기록 {pc, w, txt, mmio:{dev, off, v, wr}}
      load(bytes, at) { m.ram.set(bytes, at - m.ramBase); },
      dev(addr) { for (const d of m.devs) if (addr >= d.base && addr < d.base + d.size) return d; return null; },
      rd(addr, n, rec) {
        const d = m.dev(addr);
        if (d) { const v = d.read(addr - d.base) >>> 0; if (rec) rec.mmio = { dev: d, off: addr - d.base, v, wr: false }; return v; }
        const o = addr - m.ramBase; if (o < 0 || o + n > m.ram.length) throw new Error('잘못된 주소 0x' + addr.toString(16));
        let v = 0; for (let i = n - 1; i >= 0; i--) v = (v * 256) + m.ram[o + i]; return v;
      },
      wr(addr, n, v, rec) {
        const d = m.dev(addr);
        if (d) { d.write(addr - d.base, v >>> 0); if (rec) rec.mmio = { dev: d, off: addr - d.base, v: v >>> 0, wr: true }; return; }
        const o = addr - m.ramBase; if (o < 0 || o + n > m.ram.length) throw new Error('잘못된 주소 0x' + addr.toString(16));
        for (let i = 0; i < n; i++) { m.ram[o + i] = v & 255; v = Math.floor(v / 256); }
      },
      step() {
        if (m.halted) return null;
        const pc = m.pc, w = m.rd(pc, 4) >>> 0;
        const rec = { pc, w, txt: '', mmio: null };
        const rd = w & 31, rn = (w >>> 5) & 31;
        let next = pc + 4;
        if ((w & 0x7f800000) === 0x52800000) {                    // MOVZ
          const hw = (w >>> 21) & 3, imm = (w >>> 5) & 0xffff;
          m.x[rd] = imm * Math.pow(2, 16 * hw);
          rec.txt = 'movz';
        } else if ((w & 0x9f000000) === 0x10000000) {             // ADR
          const imm = sx((w >>> 5) & 0x7ffff, 19) * 4 + ((w >>> 29) & 3);
          m.x[rd] = pc + imm; rec.txt = 'adr';
        } else if ((w & 0xffe00c00) === 0x38400400) {             // LDRB (post-index)
          const imm = sx((w >>> 12) & 0x1ff, 9);
          m.x[rd] = m.rd(m.x[rn], 1, rec); m.x[rn] += imm; rec.txt = 'ldrb';
        } else if ((w & 0x7e000000) === 0x34000000) {             // CBZ / CBNZ
          const off = sx((w >>> 5) & 0x7ffff, 19) * 4, nz = (w >>> 24) & 1;
          const v = (w >>> 31) ? m.x[rd] : (m.x[rd] >>> 0);
          if ((v === 0) !== !!nz) next = pc + off;
          rec.txt = nz ? 'cbnz' : 'cbz';
        } else if (((w & 0xffc00000) >>> 0) === 0xb9000000) {             // STR w (unsigned offset)
          m.wr(m.x[rn] + ((w >>> 10) & 0xfff) * 4, 4, m.x[rd] >>> 0, rec); rec.txt = 'str';
        } else if (((w & 0xffc00000) >>> 0) === 0xb9400000) {             // LDR w (unsigned offset)
          m.x[rd] = m.rd(m.x[rn] + ((w >>> 10) & 0xfff) * 4, 4, rec) >>> 0; rec.txt = 'ldr';
        } else if ((w & 0x7e000000) === 0x36000000) {             // TBZ / TBNZ
          const bit = ((w >>> 31) << 5) | ((w >>> 19) & 31), off = sx((w >>> 5) & 0x3fff, 14) * 4, nz = (w >>> 24) & 1;
          const set = Math.floor(m.x[rd] / Math.pow(2, bit)) % 2 === 1;
          if (set === !!nz) next = pc + off;
          rec.txt = nz ? 'tbnz' : 'tbz';
        } else if ((w & 0xfc000000) === 0x14000000) {             // B
          next = pc + sx(w & 0x3ffffff, 26) * 4; rec.txt = 'b';
        } else if (((w & 0xfffffc1f) >>> 0) === 0xd65f0000) {             // RET
          next = m.x[rn]; rec.txt = 'ret';
          if (next === 0) m.halted = true;
        } else if (w === 0xd503207f) {                            // WFI
          m.halted = true; rec.txt = 'wfi';
        } else throw new Error('모르는 명령 0x' + w.toString(16));
        m.pc = next; m.steps++; m.last = rec;
        return rec;
      },
    };
    return m;
  }

  const words = (arr) => { const b = new Uint8Array(arr.length * 4); arr.forEach((w, i) => { b[i * 4] = w & 255; b[i * 4 + 1] = (w >>> 8) & 255; b[i * 4 + 2] = (w >>> 16) & 255; b[i * 4 + 3] = (w >>> 24) & 255; }); return b; };

  /* ① hello: aarch64-linux-gnu-gcc 로 어셈블한 그대로의 바이트. QEMU 11.1 의 virt 머신에서 같은 출력을 확인했다. */
  const HELLO = {
    base: 0x40080000,
    code: [0xd2a12000, 0x100000e1, 0x38401422, 0x34000062, 0xb9000002, 0x17fffffd, 0xd503207f, 0x17ffffff],
    asm: ['mov   x0, #0x9000000', 'adr   x1, msg', 'ldrb  w2, [x1], #1', 'cbz   w2, done', 'str   w2, [x0]', 'b     loop', 'wfi', 'b     done'],
    note: ['PL011 UART의 주소', '문자열의 주소', '글자 하나 읽기', '0이면 끝', 'UARTDR에 쓰기', '', '', ''],
    data: [0x48, 0x65, 0x6c, 0x6c, 0x6f, 0x2c, 0x20, 0x53, 0x6f, 0x43, 0x0a, 0x00],   // "Hello, SoC\n"
  };
  function hello(onChar) {
    const m = Machine();
    m.load(words(HELLO.code), HELLO.base); m.load(new Uint8Array(HELLO.data), HELLO.base + 0x20);
    m.devs.push({ base: 0x09000000, size: 0x1000, name: 'pl011', read: () => 0, write: (off, v) => { if (off === 0) onChar(String.fromCharCode(v & 255)); } });
    m.pc = HELLO.base;
    return m;
  }

  /* ② 예시 장치 TRNG 와 그 드라이버. 장치와 스펙은 발표용으로 지어낸 것이고, 드라이버 바이트는 실제 어셈블 결과다. */
  const TRNG = {
    base: 0x40080000, dev: 0x090d0000,
    // tbz 의 비트 번호만 다르다: v0.3 드라이버는 bit 0, v0.4 드라이버는 bit 4
    drv: (bit) => [0xd2a121a0, 0x52800021, 0xb9000001, 0xb9400402, bit === 4 ? 0x3627ffe2 : 0x3607ffe2, 0xb9400800, 0xd65f03c0],
    asm: (bit) => ['mov   x0, #0x90d0000', 'mov   w1, #1', 'str   w1, [x0]', 'ldr   w2, [x0, #4]', 'tbz   w2, #' + bit + ', wait', 'ldr   w0, [x0, #8]', 'ret'],
    note: ['TRNG의 주소', '', 'CTRL.START = 1', 'STATUS 읽기', 'READY를 기다린다', 'DATA 읽기', ''],
  };
  /* spec: 3(READY = bit 0) 또는 4(READY = bit 4). drvBit: 드라이버가 보는 비트 */
  function trng(spec, drvBit, seed) {
    const m = Machine();
    m.load(words(TRNG.drv(drvBit)), TRNG.base);
    const st = { started: false, countdown: 0, reads: 0, value: 0, err: false };
    let s = seed >>> 0;
    const rnd = () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s; };
    m.devs.push({
      base: TRNG.dev, size: 0x1000, name: 'trng', st,
      read(off) {
        if (off === 4) {                                   // STATUS
          st.reads++;
          if (st.started && st.countdown > 0) st.countdown--;
          const ready = st.started && st.countdown === 0;
          return (ready ? (spec === 4 ? 0x10 : 0x01) : 0) | (st.err ? 0x80 : 0);
        }
        if (off === 8) { if (!(st.started && st.countdown === 0)) { st.err = true; return 0; } st.value = rnd(); st.started = false; return st.value; }
        return 0;
      },
      write(off, v) { if (off === 0 && (v & 1)) { st.started = true; st.err = false; st.countdown = 3; } },
    });
    m.pc = TRNG.base; m.x[30] = 0;   // 돌아갈 주소 0 = 테스트 하네스
    return m;
  }

  /* 화면 밖 자가 점검: 빌드할 때와 페이지를 열 때 한 번 돈다 */
  function selftest() {
    let out = ''; const m = hello((c) => { out += c; });
    for (let i = 0; i < 200 && !m.halted; i++) m.step();
    if (out !== 'Hello, SoC\n') throw new Error('hello 자가 점검 실패: ' + JSON.stringify(out));
    const run = (spec, bit) => { const t = trng(spec, bit, 7); let n = 0; while (!t.halted && n < 400) { t.step(); n++; } return { ok: t.halted, n, v: t.x[0] }; };
    const a = run(3, 0), b = run(4, 0), c = run(4, 4);
    if (!a.ok || b.ok || !c.ok) throw new Error('trng 자가 점검 실패');
    return { hello: out, steps: m.steps, a, b, c };
  }
  return { Machine, hello, trng, HELLO, TRNG, selftest };
})();
if (typeof module !== 'undefined') module.exports = Emu;
