import socket, re, sys, time
class RSP:
    def __init__(s, port):
        s.s = socket.create_connection(('127.0.0.1', port)); s.s.settimeout(10); s.buf=b''
    def send(s, data):
        pkt = b'$' + data.encode() + b'#' + ('%02x' % (sum(data.encode()) & 0xff)).encode()
        s.s.sendall(pkt)
    def recv(s):
        while True:
            m = re.search(rb'\$([^#]*)#[0-9a-fA-F]{2}', s.buf, re.S)
            if m:
                s.buf = s.buf[m.end():]; s.s.sendall(b'+'); return m.group(1).decode('latin1')
            d = s.s.recv(65536)
            if not d: raise EOFError
            s.buf += d
    def cmd(s, data):
        s.send(data); return s.recv()
    def xfer(s, annex):
        out=''; off=0
        while True:
            r = s.cmd('qXfer:features:read:%s:%x,ffb' % (annex, off))
            out += r[1:]; off += len(r)-1
            if r[0]=='l': return out
r = RSP(int(sys.argv[1]))
print('qSupported ->', r.cmd('qSupported:xmlRegisters=aarch64')[:120])
tx = r.xfer('target.xml')
regs=[]; 
for inc in re.findall(r'href="([^"]+)"', tx):
    x = r.xfer(inc)
    for m in re.finditer(r'<reg name="([^"]+)" bitsize="(\d+)"([^>]*)>', x):
        regs.append((m.group(1), int(m.group(2)), inc))
print('features:', re.findall(r'href="([^"]+)"', tx))
print('total regs', len(regs))
num = {n:i for i,(n,b,f) in enumerate(regs)}
def rd(name):
    i = num[name]; v = r.cmd('p%x' % i)
    return int.from_bytes(bytes.fromhex(v), 'little')
def show(names):
    for n in names:
        try: print('  %-12s = 0x%x' % (n, rd(n)))
        except Exception as e: print('  %-12s ? %s' % (n, e))
print('stop:', r.cmd('?'))
show(['pc','cpsr','x0','x1','x2','SCR_EL3','SCTLR_EL3','CurrentEL','VBAR_EL3','MIDR_EL1','ID_AA64PFR1_EL1'])
print('Z0:', r.cmd('Z0,40080010,4'))
print('c ->', r.cmd('c'))
show(['pc','cpsr','x0','x1','x2'])
print('s ->', r.cmd('s'))
show(['pc'])
print('mem msg:', bytes.fromhex(r.cmd('m40080020,c')))
print('sysreg count:', sum(1 for n,b,f in regs if 'system-registers' in f))
