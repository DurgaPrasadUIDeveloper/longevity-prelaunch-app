/*
 * One-off animations on something that just opened or changed (never on plain redraws): the class is
 * added after a reflow, so the animation restarts, and removed when it ends (base.css yl-in, yl-pop, yl-flash).
 */

export function fx(el: Element | null | undefined, cls = 'yl-in'): void {
  if (!(el instanceof HTMLElement)) return;
  el.classList.remove(cls);
  void el.offsetWidth;
  el.classList.add(cls);
  el.addEventListener('animationend', () => el.classList.remove(cls), { once: true });
}

/** Glows the row of the control matching `sel` inside `box`, and brings it into view if it is off screen. */
export function flashRow(sel: string, box: Element | null, again = true): boolean {
  const r = box?.querySelector(sel);
  const row = r?.closest('.pv-row, .who-r, .hqb');
  if (!row) return false;
  fx(row, 'yl-flash');
  if (again) {
    const b = row.getBoundingClientRect();
    if (b.top < 70 || b.bottom > innerHeight)
      row.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => {
      if (!row.isConnected) flashRow(sel, box, false);
    }, 40);
  }
  return true;
}

/** Runs after React has drawn the change that the current event caused. */
export const afterDraw = (fn: () => void): void => void setTimeout(fn, 0);
