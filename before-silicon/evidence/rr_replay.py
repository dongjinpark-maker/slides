# 되감기 확인: 재생 중인 QEMU 에 gdb 원격 프로토콜로 붙어 str 명령에서 멈춘 뒤 reverse-step(bs)을 두 번 보낸다.
#   사용: python3 rr_replay.py <gdb 포트>
import re, socket, sys

class RSP:
    def __init__(self, port):
        self.s = socket.create_connection(('127.0.0.1', port)); self.s.settimeout(20); self.buf = b''
    def cmd(self, data):
        self.s.sendall(b'$' + data.encode() + b'#' + ('%02x' % (sum(data.encode()) & 0xff)).encode())
        while True:
            m = re.search(rb'\$([^#]*)#[0-9a-fA-F]{2}', self.buf, re.S)
            if m:
                self.buf = self.buf[m.end():]; self.s.sendall(b'+'); return m.group(1).decode('latin1')
            d = self.s.recv(65536)
            if not d: raise EOFError
            self.buf += d

r = RSP(int(sys.argv[1]))
print('qSupported has ReverseStep+:', 'ReverseStep+' in r.cmd('qSupported'))
reg = lambda n: int.from_bytes(bytes.fromhex(r.cmd('p%x' % n)), 'little')
show = lambda tag: print('%-14s pc 0x%x  x1 0x%x  x2 0x%x' % (tag, reg(32), reg(1), reg(2)))
r.cmd('?')
show('start')
print('break *0x40080010 ->', r.cmd('Z0,40080010,4'))
print('continue ->', r.cmd('c'))
show('at breakpoint')
print('reverse-stepi ->', r.cmd('bs')); show('after bs #1')
print('reverse-stepi ->', r.cmd('bs')); show('after bs #2')
