// 19 Nov (Shali: "hero jerks while scrolling"): the 10 hero photos keep the same order and timing as the CSS crossfade
// in hero-photo-1118.css (a new photo every 3.6 s, 1.2 s dissolve, the last one dissolves back to the first), but only
// the photo on screen and the one arriving are kept as live layers. Before, all 10 full-size photos were always-on
// layers with 10 animations running for the whole visit, even at the foot of the page. Each photo is decoded just
// before its turn, and the sequence rests while the hero is off screen or the tab is hidden.
// Without this script (or with reduced motion) the CSS crossfade / first photo stays exactly as before.
// Styles: assets/css/smooth-1119.css (html.hero-slides-js).
(() => {
  const hero = document.getElementById('top');
  const film = hero && hero.querySelector('.hero-film');
  const slides = film ? [...film.querySelectorAll('.hero-film-media')] : [];
  if (slides.length < 2 || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const HOLD = 3600, FADE = 1200, READY = 900; // ms: one photo's slot, the dissolve, how early the next photo is decoded
  let cur = 0, timer = 0, tidy = 0, onScreen = true, running = false;
  const ready = img => img.complete && img.naturalWidth > 0;
  const decode = img => { if (ready(img) && img.decode) img.decode().catch(() => {}); };
  const flush = el => void el.offsetWidth; // make the starting state real before the dissolve starts

  slides.forEach((s, i) => { s.classList.toggle('is-live', i === 0); s.classList.toggle('is-shown', i === 0); });
  document.documentElement.classList.add('hero-slides-js');

  function step() {
    const next = (cur + 1) % slides.length, a = slides[cur], b = slides[next];
    if (!ready(b)) { timer = setTimeout(step, 500); return; } // still downloading: hold the current photo
    clearTimeout(tidy);
    slides.forEach(s => { if (s !== a && s !== b) s.classList.remove('is-live', 'is-shown'); });
    if (next > cur) {
      // b sits above a: it dissolves in over a
      b.classList.add('is-live'); flush(b); b.classList.add('is-shown');
    } else {
      // back to the first photo, which sits below: show it underneath, then dissolve the last one away
      b.classList.add('is-instant', 'is-live', 'is-shown'); flush(b); b.classList.remove('is-instant');
      a.classList.remove('is-shown');
    }
    tidy = setTimeout(() => { a.classList.remove('is-live', 'is-shown'); }, FADE + 80);
    cur = next;
    queue(HOLD);
  }
  function queue(wait) {
    clearTimeout(timer);
    const next = slides[(cur + 1) % slides.length];
    timer = setTimeout(() => { decode(next); timer = setTimeout(step, READY); }, Math.max(0, wait - READY));
  }
  function sync() {
    const go = onScreen && !document.hidden;
    if (go === running) return;
    running = go;
    if (go) queue(HOLD - FADE); else clearTimeout(timer);
  }
  if ('IntersectionObserver' in window) new IntersectionObserver(e => { onScreen = e[e.length - 1].isIntersecting; sync(); }).observe(hero);
  document.addEventListener('visibilitychange', sync);
  sync();
})();
