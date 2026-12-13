#!/usr/bin/env python3
"""trng-demo 장치 모델의 레지스터 동작 시험 (QEMU qtest).

게스트 CPU 없이 레지스터 접근과 가상 시계를 시험이 직접 움직인다.
START 뒤 199us 에는 READY 가 없고 200us 에 선다는 것처럼, 시각이 걸린 동작을 실행 환경과 무관하게 확인한다.
  사용: QEMU=/path/to/qemu-system-aarch64 ./qtest_trng.py
기대값은 이 발표를 만들며 정한 것이다. 하드웨어 담당자가 확정한 값이 아니다.
"""
import json, os, socket, subprocess, sys, tempfile, time

QEMU = os.environ.get('QEMU', 'qemu-system-aarch64')
BASE = 0x090d0000
CTRL, STATUS, DATA = BASE + 0x0, BASE + 0x4, BASE + 0x8
START, IE, ERR = 1, 2, 0x80
US = 1000  # ns


class Dut:
    def __init__(self, *extra):
        self.dir = tempfile.mkdtemp(prefix='qt')
        qmp = os.path.join(self.dir, 'qmp')
        self.p = subprocess.Popen(
            [QEMU, '-M', 'virt', '-accel', 'qtest', '-qtest', 'stdio', '-qtest-log', '/dev/null',
             '-display', 'none', '-monitor', 'none', '-serial', 'none',
             '-qmp', 'unix:%s,server=on,wait=off' % qmp, *extra],
            stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, text=True)
        for _ in range(100):
            if os.path.exists(qmp):
                break
            time.sleep(0.05)
        self.q = socket.socket(socket.AF_UNIX); self.q.connect(qmp)
        self.qf = self.q.makefile('rw')
        self.qf.readline(); self.qmp('qmp_capabilities')
        self.irq = []                       # 받은 IRQ 선 변화: 'raise' / 'lower'
        # 장치의 QOM 경로를 찾아 IRQ 출력 선을 가로챈다
        dev = [e['name'] for e in self.qmp('qom-list', path='/machine/unattached')
               if e['type'] == 'child<trng-demo>'][0]
        self.cmd('irq_intercept_out /machine/unattached/%s sysbus-irq' % dev)

    def qmp(self, execute, **args):
        self.qf.write(json.dumps({'execute': execute, 'arguments': args}) + '\n'); self.qf.flush()
        while True:
            r = json.loads(self.qf.readline())
            if 'return' in r:
                return r['return']
            if 'error' in r:
                raise RuntimeError(r['error'])

    def cmd(self, line):
        self.p.stdin.write(line + '\n'); self.p.stdin.flush()
        while True:
            r = self.p.stdout.readline().split()
            if not r:
                raise EOFError(line)
            if r[0] == 'IRQ':
                self.irq.append(r[1])
            elif r[0] == 'OK':
                return r[1] if len(r) > 1 else ''
            else:
                raise RuntimeError('%s -> %s' % (line, ' '.join(r)))

    def w(self, addr, val): self.cmd('writel 0x%x 0x%x' % (addr, val))
    def r(self, addr): return int(self.cmd('readl 0x%x' % addr), 16)
    def step(self, us): self.cmd('clock_step %d' % (us * US))
    def reset(self): self.qmp('system_reset'); self.r(STATUS)   # 읽기 한 번으로 메인 루프가 리셋을 처리하게 한다
    def take_irq(self): v, self.irq = self.irq, []; return v
    def close(self):
        self.p.kill(); self.p.wait(); self.q.close()


bad = 0
def check(name, got, want):
    global bad
    ok = got == want
    bad += not ok
    fmt = (lambda v: '0x%02x' % v if isinstance(v, int) else str(v))
    print('%-58s %-6s %s' % (name, 'ok' if ok else 'FAIL', fmt(got) + ('' if ok else '  (기대 %s)' % fmt(want))))


def suite(ready_bit, *extra):
    R = 1 << ready_bit
    d = Dut(*extra)
    tag = 'READY bit %d: ' % ready_bit
    check(tag + '리셋 직후 STATUS', d.r(STATUS), 0)
    # 1. READY 는 START 뒤 200us 에 선다
    d.w(CTRL, START); d.step(199)
    check(tag + 'START 뒤 199us 의 STATUS', d.r(STATUS), 0)
    d.step(1)
    check(tag + 'START 뒤 200us 의 STATUS', d.r(STATUS), R)
    # 2. READY 는 DATA 를 읽을 때 내려간다 (STATUS 를 읽어서는 안 내려간다)
    check(tag + 'STATUS 를 다시 읽어도 READY 유지', d.r(STATUS), R)
    d.r(DATA)
    check(tag + 'DATA 를 읽은 뒤의 STATUS', d.r(STATUS), 0)
    # 3. READY 전에 DATA 를 읽으면 0 이 나오고 ERR 가 선다. 다음 START 가 ERR 를 지운다
    d.w(CTRL, START); d.step(50)
    check(tag + 'READY 전에 읽은 DATA', d.r(DATA), 0)
    check(tag + '그 뒤의 STATUS (ERR)', d.r(STATUS), ERR)
    d.step(150)
    check(tag + '200us 에는 READY 와 ERR 가 함께', d.r(STATUS), R | ERR)
    d.w(CTRL, START)
    check(tag + '다음 START 뒤의 STATUS (ERR 지워짐)', d.r(STATUS), 0)
    d.step(200); d.r(DATA)
    # 4. busy 중의 START 는 처음부터 다시 센다
    d.w(CTRL, START); d.step(150); d.w(CTRL, START); d.step(100)
    check(tag + 'busy 중 START: 첫 START 뒤 250us 의 STATUS', d.r(STATUS), 0)
    d.step(100)
    check(tag + 'busy 중 START: 둘째 START 뒤 200us 의 STATUS', d.r(STATUS), R)
    d.r(DATA)
    # 5. IRQ 는 READY 이고 IE 일 때 선다. IE 를 내리거나 DATA 를 읽으면 내려간다
    d.take_irq()
    d.w(CTRL, START | IE); d.step(199)
    check(tag + 'IE: READY 전의 IRQ 선 변화', d.take_irq(), [])
    d.step(1)
    check(tag + 'IE: READY 가 서는 순간', d.take_irq(), ['raise'])
    d.w(CTRL, 0)
    check(tag + 'IE 를 내리면', d.take_irq(), ['lower'])
    d.w(CTRL, IE)
    check(tag + 'IE 를 다시 올리면 (READY 유지 중)', d.take_irq(), ['raise'])
    d.r(DATA)
    check(tag + 'DATA 를 읽으면', d.take_irq(), ['lower'])
    # 6. 리셋이 들어오면 진행 중인 요청을 버리고 IE 도 내려간다
    d.w(CTRL, START | IE); d.step(100); d.reset(); d.step(200)
    check(tag + '리셋 뒤 300us 의 STATUS (요청 버림)', d.r(STATUS), 0)
    check(tag + '리셋 뒤의 CTRL (IE 내려감)', d.r(CTRL), 0)
    d.close()


suite(0)
suite(4, '-global', 'trng-demo.ready-bit=4')

# 오류 주입 프로퍼티: READY 는 서지만 IRQ 선은 올라가지 않는다
d = Dut('-global', 'trng-demo.fault-no-irq=on')
d.w(CTRL, START | IE); d.step(200)
check('fault-no-irq: 200us 의 STATUS', d.r(STATUS), 1)
check('fault-no-irq: IRQ 선 변화', d.take_irq(), [])
d.close()

print('%d개 실패' % bad if bad else '모두 통과')
sys.exit(1 if bad else 0)
