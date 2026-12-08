// Horizon coverage carousel (30 Oct, Shali), with previous / play-pause / next under it: the 11 checks travel left to right, one step every 1.6 s; the centre item is
// larger and the edges fade (CSS). Three copies of the list make the loop seamless (the outer two are aria-hidden); it pauses
// on hover or focus, while off screen and in a background tab. Click an item to bring it to the centre. Reduced motion: no
// autoplay. Without this script the list stays a wrapped grid.
(() => {
  const list = document.querySelector('#assessment .hz-list');
  if (!list || list.closest('.hz-rail')) return;
  const items = [...list.children], n = items.length;
  if (!n) return;
  const rail = document.createElement('div'); rail.className = 'hz-rail';
  list.parentNode.insertBefore(rail, list); rail.appendChild(list);
  const clone = () => items.map(li => { const c = li.cloneNode(true); c.setAttribute('aria-hidden', 'true'); c.removeAttribute('id'); return c; });
  list.prepend(...clone()); list.append(...clone());
  const all = [...list.children];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let i = n, timer = 0, paused = false, visible = false;
  // controls under the rail (30 Oct, Shali): previous, play/pause, next
  const icon = k => `<span class="sl" aria-hidden="true" style="--sl:url(/assets/icons/sl/${k}.svg)"></span>`;
  const P = { back: 'arrow_back', fwd: 'arrow_forward', pause: 'pause', play: 'play' };
  const bar = document.createElement('div'); bar.className = 'hz-ctrl';
  bar.innerHTML = `<button type="button" class="hz-cbtn hz-prev" aria-label="Previous">${icon(P.back)}</button>`
    + `<button type="button" class="hz-cbtn hz-toggle" aria-label="Pause">${icon(P.pause)}</button>`
    + `<button type="button" class="hz-cbtn hz-next" aria-label="Next">${icon(P.fwd)}</button>`;
  rail.after(bar);
  const toggle = bar.querySelector('.hz-toggle');
  let stopped = reduced.matches;
  function paintToggle() { toggle.innerHTML = icon(stopped ? P.play : P.pause); toggle.setAttribute('aria-label', stopped ? 'Play' : 'Pause'); toggle.setAttribute('aria-pressed', String(stopped)); }
  bar.querySelector('.hz-prev').addEventListener('click', () => { go(i - 1); run(); });
  bar.querySelector('.hz-next').addEventListener('click', () => { go(i + 1); run(); });
  toggle.addEventListener('click', () => { stopped = !stopped; paintToggle(); run(); });
  paintToggle();
  function place(anim) {
    const step = all[0].offsetWidth;
    list.classList.toggle('no-anim', !anim);
    list.style.transform = `translate3d(${(rail.clientWidth / 2 - step * (i + .5)).toFixed(1)}px,0,0)`;
    all.forEach((el, k) => el.classList.toggle('is-centre', k === i));
  }
  function go(to, anim = true) { i = to; place(anim); }
  // left to right: the row moves right, so the next item to centre is the one on the left
  function tick() { go(i - 1); }
  list.addEventListener('transitionend', e => {
    if (e.target !== list) return;
    if (i < n) { go(i + n, false); }            // wrapped past the first copy: jump to the same item in the middle copy
    else if (i >= 2 * n) { go(i - n, false); }
  });
  all.forEach((el, k) => el.addEventListener('click', () => { go(k); restart(); }));
  function run() { clearInterval(timer); timer = 0; if (!stopped && !paused && visible && !document.hidden) timer = setInterval(tick, 1600); }
  function restart() { run(); }
  rail.addEventListener('pointerenter', () => { paused = true; run(); });
  rail.addEventListener('pointerleave', () => { paused = false; run(); });
  rail.addEventListener('focusin', () => { paused = true; run(); });
  rail.addEventListener('focusout', () => { paused = false; run(); });
  document.addEventListener('visibilitychange', run);
  new IntersectionObserver(es => { visible = es[0].isIntersecting; run(); }).observe(rail);
  addEventListener('resize', () => place(false));
  document.fonts.ready.then(() => place(false));
  place(false);
})();
