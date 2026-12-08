// Enhance only figures with reviewed, local videos. Unavailable clips stay as stills.
(() => {
  // 5 Nov: Women added (Veo 3.1 Lite turntable; Kling's filter blocked it), retimed to the same 5 s as Men and Children
  const sources = {'male-supplied-transparent':'male', 'female-supplied-transparent':'female', 'junior-frosted':'junior'};
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const hover = matchMedia('(hover: hover) and (pointer: fine)');
  document.querySelectorAll('img[src*="/assets/img/horizon-gold/"]').forEach(img => {
    const name = sources[(img.getAttribute('src').match(/horizon-gold\/([a-z-]+)\.webp/) || [])[1]];
    const fig = img.closest('.qx-fig, .dd-pathway-portrait');
    if (!name || !fig || navigator.connection?.saveData) return;
    // Use the video's exact first frame so hover never swaps between two poses.
    const poster = new Image();
    poster.onload = () => { img.src = poster.src; };
    poster.src = `/assets/video/turn/${name}-front.webp`;
    const card = fig.closest('article, .qx-card, .dd-pathway') || fig;
    const video = document.createElement('video');
    video.className = 'fig-turn-video';
    video.muted = true; video.playsInline = true; video.preload = 'none';
    video.setAttribute('aria-hidden','true'); video.setAttribute('tabindex','-1');
    video.setAttribute('disablepictureinpicture','');
    fig.classList.add('fig-turn'); fig.appendChild(video);
    let active = false, hovered = false, focused = false, visible = false, failed = false, returning = false, returnFrame = 0;
    function place() {
      const f = fig.getBoundingClientRect(), r = img.getBoundingClientRect();
      Object.assign(video.style, {left:`${r.left-f.left}px`,top:`${r.top-f.top}px`,width:`${r.width}px`,height:`${r.height}px`});
    }
    function reset(fallback = false) {
      cancelAnimationFrame(returnFrame); returnFrame = 0; returning = false;
      active = false; video.pause();
      if (fallback) fig.classList.remove('is-turning');
    }
    function start() {
      if (failed || reduced.matches || document.hidden || (active && !returning)) return;
      const resume = returning;
      cancelAnimationFrame(returnFrame); returnFrame = 0; returning = false;
      active = true; place();
      if (!video.getAttribute('src')) video.src = `/assets/video/turn/${name}-scrub.mp4`;
      if (!resume && video.ended) video.currentTime = 0;
      const promise = video.play();
      if (promise) promise.catch(() => reset(true));
    }
    function settle() {
      if (hovered || focused || !active || returning) return;
      video.pause(); returning = true;
      const from = video.currentTime || 0;
      const end = Math.max(0, (video.duration || 0) - 1 / 24);
      const target = 0;
      const duration = 1000 + Math.abs(target - from) * 260;
      const started = performance.now();
      function step(now) {
        if (!returning) return;
        const t = Math.min(1, (now - started) / duration);
        const eased = t * t * t * (t * (t * 6 - 15) + 10);
        if (!video.seeking || t === 1) video.currentTime = from + (target - from) * eased;
        if (t < 1) returnFrame = requestAnimationFrame(step); else reset();
      }
      returnFrame = requestAnimationFrame(step);
    }
    // Once decoded, the video remains the single visible surface, including at rest.
    video.addEventListener('playing', () => {
      if (!active || reduced.matches || document.hidden) { reset(); return; }
      fig.classList.add('is-turning');
    });
    video.addEventListener('error', () => { failed = true; reset(true); });
    video.addEventListener('ended', () => {
      active = false;
      if (hover.matches && visible && (hovered || focused)) start(); else reset();
    });
    card.addEventListener('mouseenter', () => { hovered = true; if (hover.matches) start(); });
    card.addEventListener('mouseleave', () => { hovered = false; settle(); });
    card.addEventListener('focusin', () => { if (hover.matches) { focused = true; start(); } });
    card.addEventListener('focusout', e => { if (!card.contains(e.relatedTarget)) { focused = false; settle(); } });
    new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting && entries[0].intersectionRatio >= .5;
      if (!visible) { reset(); if (video.readyState) video.currentTime = 0; return; }
    }, {threshold:.5}).observe(fig);
    reduced.addEventListener('change', () => { if (reduced.matches) { reset(true); video.currentTime = 0; } });
    document.addEventListener('visibilitychange', () => { if (document.hidden) reset(); });
    addEventListener('resize', () => { if (active) place(); });
    img.addEventListener('load', place);
  });
})();
