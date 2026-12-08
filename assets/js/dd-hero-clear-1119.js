// 19 Nov (Shali: "fix these hero image text overlaps for all three Horizons"). On phones the Horizon page hero photo
// filled the whole screen and the title + line sat on top of the model's head through a white fade. The photo now
// starts just under the text block, so the head is always clear of the words, whatever the Horizon, font or line
// count. This script only measures where the text block ends and hands it to CSS (--dd-copy-end in mobile-1119.css).
(() => {
  const hero = document.querySelector('.dd-hero'), copy = hero && hero.querySelector('.dd-hero-grid');
  if (!hero || !copy) return;
  const phone = matchMedia('(max-width: 767px)');
  let queued = false;
  function measure() {
    queued = false;
    if (!phone.matches) { hero.style.removeProperty('--dd-copy-end'); return; }
    // the last visible line of the copy (the facts and price rows are hidden on phones)
    let end = 0; const top = hero.getBoundingClientRect().top;
    copy.querySelectorAll('h1, p, dl, .dd-lead').forEach(el => { if (el.getClientRects().length && getComputedStyle(el).visibility !== 'hidden') end = Math.max(end, el.getBoundingClientRect().bottom - top); });
    if (end > 0) hero.style.setProperty('--dd-copy-end', Math.round(end) + 'px');
  }
  const schedule = () => { if (!queued) { queued = true; requestAnimationFrame(measure); } };
  addEventListener('resize', schedule); addEventListener('load', schedule); phone.addEventListener('change', schedule);
  document.addEventListener('horizonchange', () => setTimeout(schedule, 30));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(schedule);
  new MutationObserver(schedule).observe(document.documentElement, { attributes: true, attributeFilter: ['data-font'] });
  if ('ResizeObserver' in window) new ResizeObserver(schedule).observe(copy);
  measure();
})();
