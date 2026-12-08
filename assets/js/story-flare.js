// Light-ray edge flare (30 Oct, Shali; 2 Nov: on all three sections after the hero). One fixed flare on the bottom edge of the
// screen; see story-flare.css. Each [data-flare] section drives it while it is on screen:
//   - a section taller than the screen (the pinned quiet story, the Horizon story): progress = how far the visitor has
//     scrolled through it (0 at its start, 1 at its end); fades in over the first 4% and out over the last 6% (the original).
//   - a shorter section, or one marked data-flare-mode="path" (Beyond): progress = its path across the screen; fades in and out over the first and last 18%.
// [data-flare="light"] = a Starlight section: the flare switches to its light-ground look (.sf-light) and stays softer.
// The strongest section wins; one rAF per scroll frame, nothing runs while no flare section is on screen.
(() => {
  const sections = [...document.querySelectorAll('[data-flare]')];
  if (!sections.length) return;
  const flare = document.createElement('div'); flare.className = 'story-flare'; flare.setAttribute('aria-hidden', 'true');
  flare.innerHTML = '<span class="sf-grain"></span><span class="sf-haze"></span><span class="sf-bloom"></span><span class="sf-band"></span><span class="sf-streak"></span><span class="sf-core"></span>';
  document.body.appendChild(flare);
  let raf = 0;
  const clamp = n => Math.max(0, Math.min(1, n));
  function measure(el) {
    const r = el.getBoundingClientRect(), H = innerHeight;
    if (r.bottom <= 0 || r.top >= H || getComputedStyle(el).visibility === 'hidden') return null;
    const span = r.height - H;
    if (span > 0 && el.dataset.flareMode !== 'path') {
      const f = clamp(-r.top / span);
      return { f, o: r.top > 0 ? 0 : Math.min(clamp(f / .04), clamp((1 - f) / .06)) };
    }
    const f = clamp((H - r.top) / (H + r.height));
    return { f, o: Math.min(clamp(f / .18), clamp((1 - f) / .18)) };
  }
  function paint() {
    raf = 0;
    let best = null, light = false;
    for (const el of sections) {
      const m = measure(el);
      if (m && (!best || m.o > best.o)) { best = m; light = el.dataset.flare === 'light'; }
    }
    if (!best) { flare.style.setProperty('--o', 0); return; }
    flare.classList.toggle('sf-light', light);
    flare.style.setProperty('--f', best.f.toFixed(4));
    flare.style.setProperty('--o', (best.o * (light ? .7 : 1)).toFixed(3));
  }
  const queue = () => { if (!raf) raf = requestAnimationFrame(paint); };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  addEventListener('load', queue);
  queue();
})();
