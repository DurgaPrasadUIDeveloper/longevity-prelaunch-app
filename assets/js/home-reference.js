// Progressive enhancement: native scrolling stays in charge; no wheel interception.
(() => {
  const hero = document.getElementById('top');
  const track = document.querySelector('.home-hero-track');
  if (!hero || !track) return;
  const next = document.getElementById('quiet-story');
  const nextContent = next?.querySelector('.da-board');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = value => Math.min(1, Math.max(0, value));
  const smooth = value => { const t = clamp(value); return t * t * (3 - 2 * t); };
  let distance = 0, reveal = 0, frame = 0;
  function draw() {
    frame = 0;
    const progress = distance ? -track.getBoundingClientRect().top / (distance + reveal) : 0;
    const p = clamp(progress);
    // Keep the shrinking frame fixed while its image and logo finish the exit.
    const scene = reveal ? 1 - smooth((progress - .88) / .08) : 1;
    hero.style.setProperty('--home-scene-opacity', String(scene));
    const appear = clamp((p - .12) / .16), disappear = 1 - clamp((p - .82) / .16);
    // The photo frame shrinks once and holds; only the separate gold layer expands.
    hero.style.setProperty('--home-morph', String(clamp(p / .45)));
    hero.style.setProperty('--home-copy-opacity', String(1 - clamp(p / .32)));
    hero.style.setProperty('--home-copy-y', `${-48 * clamp(p / .32)}px`);
    hero.style.setProperty('--home-gold-opacity', String(appear * disappear));
    // 4 Nov (Shali): no dark fade; the next section shows through the opening of the O instead (see measure()).
    hero.style.setProperty('--home-end-fade', reveal ? '0' : String(clamp((p - .85) / .15)));
    const base = Math.min(innerWidth * .65, innerHeight * .7);
    const growth = clamp((p - .6) / .4);
    const width = base * (.45 + .55 * clamp(p / .6)) * (1 + 6 * growth * growth);
    hero.style.setProperty('--home-gold-width', `${width}px`);
    if (reveal) {
      // the hole is cut through the photos only (the gold ring draws over it), sized to sit under the gold band
      // (opening ~23%, outer edge ~32% of the symbol's width), so the whole opening shows the next section
      const hole = p > .55 ? width * .28 * clamp((p - .55) / .06) : 0;
      const open = hole >= Math.hypot(innerWidth, innerHeight) / 2 && appear * disappear <= .01;
      hero.style.setProperty('--home-hole', `${hole.toFixed(1)}px`);
      if (nextContent) {
        // Show content through the logo opening only, never around the outer frame.
        // Expand this window with the final fade, then release normal page scrolling.
        const rect = nextContent.getBoundingClientRect();
        const sectionRect = next.querySelector('.quiet-stage').getBoundingClientRect();
        const gutter = parseFloat(getComputedStyle(hero).getPropertyValue('--site-gutter')) || 24;
        next.style.setProperty('--home-next-bounds', scene === 0 ? 'none' :
          `inset(${Math.max(0, 20 * scene - sectionRect.top)}px ${gutter * scene}px ${Math.max(0, sectionRect.bottom - innerHeight + 20 * scene)}px ${gutter * scene}px)`);
        const radius = Math.max(hole, Math.hypot(innerWidth, innerHeight) * (1 - scene));
        next.style.setProperty('--home-next-clip', scene === 0 ? 'none' :
          `circle(${radius.toFixed(1)}px at ${innerWidth / 2 - rect.left}px ${innerHeight / 2 - rect.top}px)`);
        next.inert = hole === 0;
      }
      hero.classList.toggle('home-portal', hole > 0); hero.classList.toggle('home-portal-open', open);
    }
    hero.dispatchEvent(new CustomEvent('yodaheroprogress', {detail:{p,width,opacity:appear * disappear}}));
  }
  function measure() {
    // 4 Nov (Shali): phones skip the shrink-and-gold-symbol sequence; the hero simply scrolls away (Neko).
    distance = reduced.matches || innerWidth < 768 ? 0 : Math.round(innerHeight);
    // 4 Nov (Shali): one more screen of hold, during which the next section rises beneath the hero (the track's
    // negative bottom margin) and is seen through the O as it zooms.
    reveal = distance ? Math.round(innerHeight) : 0;
    track.style.height = distance ? `${hero.offsetHeight + distance + reveal}px` : 'auto';
    track.style.marginBottom = reveal ? `${-reveal}px` : '';
    track.classList.toggle('home-has-portal', !!reveal);
    if (next) next.classList.toggle('home-next-reveal', !!reveal);
    if (!reveal && next) { next.style.removeProperty('--home-next-clip'); next.style.removeProperty('--home-next-bounds'); next.inert = false; }
    if (!reveal) { hero.classList.remove('home-portal', 'home-portal-open'); hero.style.removeProperty('--home-hole'); }
    draw();
  }
  function schedule() { if (!frame) frame = requestAnimationFrame(draw); }
  addEventListener('scroll', schedule, {passive:true});
  addEventListener('resize', measure);
  addEventListener('load', measure);
  reduced.addEventListener('change', measure);
  new ResizeObserver(measure).observe(hero);
  measure();
})();
