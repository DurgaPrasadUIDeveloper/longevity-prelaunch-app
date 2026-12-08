// Journey line (2 Nov): Assess (Diagnostics + Build on your Horizon), Care, Programs. Shown while any of them is on screen,
// the step whose section holds the middle of the screen is current. Steps jump to the start of their section.
// 3 Nov (Shali): on desktop the line no longer floats over cards. It docks in the empty band that opens each section
// (above the Horizon heading, above Care, and between the Care cards and Programs) and scrolls with the page; the band
// nearest the middle of the screen holds it. Phones keep the floating line at the foot of the screen.
(() => {
  const steps = [['Assess', ['quiet-story', 'beyond']], ['Care', ['care']], ['Programs', ['programs']]]
    .map(([label, ids]) => ({ label, els: ids.map(id => document.getElementById(id)).filter(Boolean) })).filter(s => s.els.length);
  if (!steps.length) return;
  const nav = document.createElement('nav'); nav.className = 'yl-journey'; nav.setAttribute('aria-label', 'Your journey');
  steps.forEach((s, i) => { const a = document.createElement('a'); a.href = '#' + s.els[0].id; a.innerHTML = `<i>0${i + 1}</i>${s.label}`; s.a = a; nav.append(a); });
  document.body.append(nav);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const desk = matchMedia('(min-width: 1001px)');
  steps.forEach(s => s.a.addEventListener('click', e => {
    e.preventDefault();
    let y = s.els[0].getBoundingClientRect().top + scrollY;
    if (s.els[0].id === 'quiet-story' && window.YLPortal) y = Math.max(y, YLPortal.end());
    if (desk.matches && window.YLHeader) YLHeader.travel(y); // the header steps aside so it never sits on the docked line
    scrollTo({ top: y, behavior: reduced ? 'auto' : 'smooth' });
  }));
  // Docking bands (page coordinates): from the section top, or the previous content on the same ground, down to the
  // section's opening content.
  const q = s => document.querySelector(s);
  const bands = [
    () => [q('#quiet-story'), [q('#quiet-story .da-opening'), q('#quiet-story .da-horizon')]],
    () => [q('#care'), [q('#care .cf-head')]],
    () => [q('#care .cf-list'), [q('#programs .pg-head')], true],
  ];
  function band(fn) {
    const [from, to, fromBottom] = fn();
    if (!from || to.some(el => !el)) return null;
    const r = from.getBoundingClientRect(), top = (fromBottom ? r.bottom : r.top) + scrollY;
    const bottom = Math.min(...to.map(el => el.getBoundingClientRect().top)) + scrollY;
    return bottom - top >= nav.offsetHeight + 24 ? (top + bottom) / 2 : null;
  }
  let frame = 0;
  function paint() {
    frame = 0;
    const mid = innerHeight / 2; let current = null;
    for (const s of steps) for (const el of s.els) { const r = el.getBoundingClientRect(); if (r.top <= mid && r.bottom >= mid) current = s; }
    // hide while the hero portal is still running (the quiet story sits over the pinned hero)
    if (current && current.els[0].id === 'quiet-story' && window.YLPortal && scrollY < YLPortal.end() - innerHeight * .2) current = null;
    let docked = false;
    if (desk.matches) {
      // the current step's band when it is on screen, otherwise the band nearest the middle of the screen
      const centre = scrollY + mid, all = bands.map(band), mids = all.filter(v => v !== null);
      if (mids.length) {
        const own = current ? all[steps.indexOf(current)] : null;
        const at = own != null && own > scrollY && own < scrollY + innerHeight ? own
          : mids.reduce((a, b) => Math.abs(b - centre) < Math.abs(a - centre) ? b : a);
        nav.style.top = Math.round(at - nav.offsetHeight / 2) + 'px'; docked = true;
      }
    }
    if (!docked) nav.style.top = '';
    nav.classList.toggle('is-docked', docked);
    nav.classList.toggle('is-on', !!current);
    steps.forEach(s => { if (s === current) s.a.setAttribute('aria-current', 'step'); else s.a.removeAttribute('aria-current'); });
  }
  const schedule = () => { if (!frame) frame = requestAnimationFrame(paint); };
  addEventListener('scroll', schedule, { passive: true }); addEventListener('resize', schedule); addEventListener('load', schedule); schedule();
  desk.addEventListener('change', schedule);
})();
