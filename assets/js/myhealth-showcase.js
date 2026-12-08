/* Finite app-screen row: native touch scrolling, arrows and keyboard. */
(() => {
  const root = document.getElementById('myhealth');
  if (!root) return;
  const track = root.querySelector('.mh-track');
  const cards = [...track.querySelectorAll('.mh-card')];
  const nav = root.querySelector('.mh-nav');
  const prev = nav.querySelector('.mh-prev'), next = nav.querySelector('.mh-next');
  const status = root.querySelector('.mh-status');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let active = 0, target = 0, animation = 0, syncFrame = 0, drag = null;
  const step = () => cards[1].offsetLeft - cards[0].offsetLeft;
  const limit = () => Math.max(0, track.scrollWidth - track.clientWidth);
  function select() {
    const end = limit();
    active = end > 1 && track.scrollLeft >= end - 2 ? cards.length - 1 : Math.min(cards.length - 1, Math.round(track.scrollLeft / step()));
    cards.forEach((card, i) => card.classList.toggle('is-active', i === active));
    root.querySelector('.mh-counter b').textContent = String(active + 1).padStart(2, '0');
    prev.disabled = track.scrollLeft <= 1;
    next.disabled = track.scrollLeft >= end - 1;
  }
  function announce() { status.textContent = `${active + 1} of ${cards.length}: ${cards[active].querySelector('.mh-ct').textContent}`; }
  function cancel() { cancelAnimationFrame(animation); animation = 0; track.classList.remove('is-animating'); }
  function go(index) {
    cancel();
    const from = track.scrollLeft;
    target = Math.max(0, Math.min(limit(), index * step()));
    if (reduced.matches || Math.abs(target - from) < 1) { track.scrollLeft = target; select(); announce(); return; }
    track.classList.add('is-animating');
    const start = performance.now();
    function tick(now) {
      const t = Math.min(1, (now - start) / 650);
      track.scrollLeft = from + (target - from) * (1 - Math.pow(1 - t, 4));
      select();
      if (t < 1) animation = requestAnimationFrame(tick);
      else { animation = 0; track.classList.remove('is-animating'); select(); announce(); }
    }
    animation = requestAnimationFrame(tick);
  }
  function browse(direction) {
    const x = animation ? target : track.scrollLeft;
    go(direction > 0 ? Math.floor((x + 1) / step()) + 1 : Math.ceil((x - 1) / step()) - 1);
  }
  next.addEventListener('click', () => browse(1));
  prev.addEventListener('click', () => browse(-1));
  track.addEventListener('keydown', e => {
    if (!['ArrowRight','ArrowLeft','Home','End'].includes(e.key)) return;
    e.preventDefault();
    if (e.key === 'Home') go(0);
    else if (e.key === 'End') go(cards.length - 1);
    else browse(e.key === 'ArrowRight' ? 1 : -1);
  });
  track.addEventListener('scroll', () => {
    if (!syncFrame) syncFrame = requestAnimationFrame(() => { syncFrame = 0; select(); });
  }, {passive: true});
  track.addEventListener('scrollend', () => { select(); announce(); });
  track.addEventListener('wheel', cancel, {passive: true});
  track.addEventListener('pointerdown', e => {
    cancel();
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    drag = {x: e.clientX, left: track.scrollLeft};
    track.setPointerCapture(e.pointerId); track.classList.add('is-dragging');
  });
  track.addEventListener('pointermove', e => { if (drag) track.scrollLeft = drag.left - (e.clientX - drag.x); });
  function finishDrag() {
    if (!drag) return;
    drag = null; track.classList.remove('is-dragging');
    go(track.scrollLeft >= limit() - step() / 2 ? cards.length - 1 : Math.round(track.scrollLeft / step()));
  }
  track.addEventListener('pointerup', finishDrag);
  track.addEventListener('pointercancel', finishDrag);
  new ResizeObserver(() => {
    cancel(); track.scrollLeft = Math.min(limit(), active * step());
    root.querySelectorAll('.mh-phone').forEach(phone => phone.style.setProperty('--app-scale', phone.querySelector('.mh-display').clientWidth / 440));
    select();
  }).observe(track);
  reduced.addEventListener('change', () => { cancel(); select(); });
  nav.hidden = false; root.dataset.carouselReady = ''; select();
  // Motion follows scroll position; no hidden/reveal state and no idle animation loop.
  let inView = false, motionFrame = 0;
  // 19 Nov (smoother scroll): the drift has been held still since 17 Nov (mh-still-1117.css), but this script still wrote
  // its three values on every card on every scroll frame and flipped data-motion-active on the whole section, restyling
  // all ~1,700 elements of My Health each time (80-100 ms when the section came into or left view). While that stylesheet
  // is linked, nothing is written per frame and only the report counter itself is told to run or pause.
  // Remove the mh-still-1117.css <link> and the drift works as before.
  const held = typeof document.querySelector === 'function' && !!document.querySelector('link[rel="stylesheet"][href*="mh-still-1117"]');
  const counters = held ? [...root.querySelectorAll('.mh-figma [data-node-id="6716:19235"]')] : [];
  function setActive(on) {
    if (held) counters.forEach(node => { node.style.animationPlayState = on ? 'running' : ''; });
    else root.toggleAttribute('data-motion-active', on);
  }
  function paintDepth() {
    motionFrame = 0;
    if (!inView || reduced.matches) return;
    const positions = cards.map(card => card.getBoundingClientRect());
    positions.forEach((rect, i) => {
      if (rect.right < 0 || rect.left > innerWidth) return;
      const progress = Math.max(0, Math.min(1, (innerHeight - rect.top) / (innerHeight + rect.height)));
      cards[i].style.setProperty('--mh-device-y', (10 - progress * 20).toFixed(2) + 'px');
      cards[i].style.setProperty('--mh-float-y', (10 - progress * 20).toFixed(2) + 'px');
      cards[i].style.setProperty('--mh-float-scale', (.99 + progress * .02).toFixed(4));
    });
  }
  function depth() { if (!held && inView && !motionFrame && !reduced.matches) motionFrame = requestAnimationFrame(paintDepth); }
  const view = new IntersectionObserver(entries => {
    inView = entries[0].isIntersecting;
    setActive(inView && !reduced.matches);
    if (inView) depth();
  }, {threshold: 0});
  view.observe(track);
  addEventListener('scroll', depth, {passive: true});
  addEventListener('resize', depth, {passive: true});
  track.addEventListener('scroll', depth, {passive: true});
  reduced.addEventListener('change', () => {
    setActive(inView && !reduced.matches);
    if (reduced.matches) cards.forEach(card => {
      card.style.removeProperty('--mh-device-y'); card.style.removeProperty('--mh-float-y'); card.style.removeProperty('--mh-float-scale');
    });
    else depth();
  });
})();
