// 키보드, 마우스, 게임패드
export class Input {
  constructor(el) {
    this.el = el; this.k = {}; this.hit = {}; this.up = {}; this.mx = 0; this.my = 0; this.wheel = 0; this.locked = false; this.sens = 1; this.inv = false; this.bot = null; this.pad = null; this.ui = false;
    const map = { KeyW: 'f', ArrowUp: 'f', KeyS: 'b', ArrowDown: 'b', KeyA: 'l', ArrowLeft: 'l', KeyD: 'r', ArrowRight: 'r', ShiftLeft: 'run', ShiftRight: 'run', KeyC: 'crouch', Space: 'jump', KeyF: 'use', KeyE: 'use', KeyQ: 'net', KeyR: 'reload', KeyH: 'heal', KeyX: 'heal', Digit1: 'n1', Digit2: 'n2', Digit3: 'n3', Digit4: 'n4', Escape: 'esc', Enter: 'ok', KeyZ: 'soothe' };
    addEventListener('keydown', (e) => { const a = map[e.code]; if (!a) return; if (!e.repeat) this.press(a); if (['Space', 'ArrowUp', 'ArrowDown'].includes(e.code) || (this.locked && a !== 'esc')) e.preventDefault(); }); addEventListener('keyup', (e) => { const a = map[e.code]; if (a) this.rel(a); }); addEventListener('blur', () => { for (const a in this.k) if (this.k[a]) this.rel(a); });
    el.addEventListener('mousedown', (e) => { if (!this.locked) return; this.press(['atk', 'mid', 'blk'][e.button] || 'mid'); e.preventDefault(); }); addEventListener('mouseup', (e) => this.rel(['atk', 'mid', 'blk'][e.button] || 'mid')); addEventListener('contextmenu', (e) => e.preventDefault()); addEventListener('mousemove', (e) => { if (!this.locked) return; if (Math.abs(e.movementX) > 400 || Math.abs(e.movementY) > 400) return; this.mx += e.movementX; this.my += e.movementY; }); addEventListener('wheel', (e) => { if (this.locked) this.wheel += Math.sign(e.deltaY); }, { passive: true });
    document.addEventListener('pointerlockchange', () => { const l = document.pointerLockElement === el; if (this.locked && !l) this.onUnlock?.(); this.locked = l; });
  }
  lock() { if (this.bot || document.pointerLockElement === this.el) return; try { const p = this.el.requestPointerLock({ unadjustedMovement: true }); p?.catch?.(() => { try { this.el.requestPointerLock()?.catch?.(() => {}); } catch {} }); } catch { try { this.el.requestPointerLock(); } catch {} } }
  unlock() { if (document.pointerLockElement) document.exitPointerLock(); }
  press(a) { if (!this.k[a]) this.hit[a] = true; this.k[a] = true; } rel(a) { if (this.k[a]) this.up[a] = true; this.k[a] = false; }
  poll(dt) {                                                 // 게임패드 → 같은 이름의 입력
    const p = navigator.getGamepads?.()[0]; this.ax = 0; this.az = 0; if (!p) return; const d = (v) => (Math.abs(v) < .16 ? 0 : (v - Math.sign(v) * .16) / .84); this.ax = d(p.axes[0]); this.az = d(p.axes[1]); const rx = d(p.axes[2]), ry = d(p.axes[3]); this.mx += rx * Math.abs(rx) * 1500 * dt; this.my += ry * Math.abs(ry) * 1000 * dt; const m = { 0: 'jump', 1: 'crouch', 2: 'use', 3: 'heal', 4: 'net', 5: 'blk', 7: 'atk', 6: 'blk', 10: 'run', 11: 'soothe', 12: 'n1', 14: 'n2', 13: 'n3', 15: 'n4', 9: 'esc' }; this.ps ||= {}; for (const b in m) { const v = p.buttons[b]?.pressed; if (v && !this.ps[b]) { this.press(m[b]); this.pad = true; } if (!v && this.ps[b]) this.rel(m[b]); this.ps[b] = v; } if (this.ax || this.az || rx || ry) this.pad = true;
  }
  end() { this.hit = {}; this.up = {}; this.mx = this.my = 0; this.wheel = 0; }
}
