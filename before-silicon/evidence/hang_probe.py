#!/usr/bin/env python3
"""멈춘 테스트가 어디서 멈췄는지 본다: QEMU 모니터에서 PC 와 STATUS 를 읽는다.
  사용: hang_probe.py <모니터 소켓> <ELF>
  출력 예: HANG: in trng_read, STATUS=0x00000010
"""
import re, socket, subprocess, sys, time
sock, elf = sys.argv[1], sys.argv[2]
s = socket.socket(socket.AF_UNIX); s.settimeout(3); s.connect(sock)
def hmp(cmd):
    s.sendall(cmd.encode() + b'\n'); time.sleep(0.3)
    try:
        return s.recv(65536).decode('latin1')
    except socket.timeout:
        return ''
hmp('')                                         # 인사말을 흘려보낸다
pc = int(re.search(r'PC=([0-9a-f]+)', hmp('info registers')).group(1), 16)
st = int(re.search(r'090d0004: (0x[0-9a-f]+)', hmp('xp /1wx 0x090d0004')).group(1), 16)
syms = sorted((int(a, 16), n) for a, t, n in
              (l.split() for l in subprocess.check_output(['aarch64-linux-gnu-nm', elf], text=True).splitlines()
               if len(l.split()) == 3) if t in 'Tt')
name = [n for a, n in syms if a <= pc][-1]
print('HANG: in %s, STATUS=0x%08x' % (name, st))
