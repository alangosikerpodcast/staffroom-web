// every ball follows the finger itself, not the step it falls on. It settles when they let go. The range input stays for the keyboard
let on = null;
const frac = (d, x) => Math.max(0, Math.min(1, (x - d.r.left) / d.r.width));
const paint = () => { const d = on; if (!d) return; d.f = 0; const t = d.t, n = d.lo + d.p * (d.hi - d.lo), v = String(d.lo + Math.round((n - d.lo) / d.st) * d.st); if (v !== t.value) { t.value = v; t.dispatchEvent(new Event('input', { bubbles: true })); } d.w.classList.add('mv'); d.w.style.setProperty('--p', d.p * 100 + '%'); };
const move = (d, x) => { d.p = frac(d, x); d.go = true; d.f ||= requestAnimationFrame(paint); };
const drop = keep => { const d = on; on = null; if (!d) return; cancelAnimationFrame(d.f); d.w.classList.remove('gr'); if (!d.go) return; if (keep) { on = d; paint(); on = null; } d.w.classList.remove('mv'); d.t.dispatchEvent(new Event('input', { bubbles: true })); d.w.classList.remove('mv'); d.t.dispatchEvent(new Event('change', { bubbles: true })); };
export const slides = () => {
  addEventListener('pointerdown', v => { const w = v.target.closest?.('.pn-l'), t = w?.querySelector('input[type=range]'); if (!t || v.button || on) return; const r = w.getBoundingClientRect(); on = { w, t, r, id: v.pointerId, x: v.clientX, y: v.clientY, lo: +t.min || 0, hi: +t.max || 100, st: +t.step || 1, touch: v.pointerType !== 'mouse' }; w.classList.add('gr'); try { w.setPointerCapture(v.pointerId); } catch {} if (!on.touch) { v.preventDefault(); t.focus({ preventScroll: true }); move(on, v.clientX); } }, true);
  addEventListener('pointermove', v => { const d = on; if (!d || v.pointerId !== d.id) return; if (d.touch && !d.go) { const x = Math.abs(v.clientX - d.x), y = Math.abs(v.clientY - d.y); if (x < 3 || x < y) return; } move(d, v.clientX); }, true);
  addEventListener('pointerup', v => { const d = on; if (!d || v.pointerId !== d.id) return; if (!d.go && Math.abs(v.clientY - d.y) < 8) move(d, v.clientX); drop(true); }, true);
  addEventListener('pointercancel', v => { if (on?.id === v.pointerId) drop(true); }, true);
  // on a phone a sideways finger is for the ball: neither the page nor the chat app takes it
  addEventListener('touchmove', v => { if (on?.go && v.cancelable) v.preventDefault(); }, { passive: false });
};
