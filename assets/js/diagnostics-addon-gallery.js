// Native swipe/trackpad gallery, with explicit controls and keyboard navigation.
(() => {
  const gallery = document.querySelector('#addon-gallery');
  if (!gallery) return;
  const cards = [...gallery.querySelectorAll('.dd-addon')];
  const prev = document.querySelector('[data-gallery-prev]');
  const next = document.querySelector('[data-gallery-next]');
  const progress = document.querySelector('.dd-gallery-track span');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  function update() {
    const max = gallery.scrollWidth - gallery.clientWidth;
    prev.disabled = gallery.scrollLeft < 2;
    next.disabled = gallery.scrollLeft >= max - 2;
    progress.style.width = `${max > 0 ? Math.max(12, gallery.clientWidth / gallery.scrollWidth * 100) : 100}%`;
    progress.style.marginLeft = `${max > 0 ? gallery.scrollLeft / max * (100 - parseFloat(progress.style.width)) : 0}%`;
  }
  function advance(direction) {
    const step = cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : gallery.clientWidth;
    gallery.scrollBy({left: direction * step, behavior: motion.matches ? 'auto' : 'smooth'});
  }
  prev.addEventListener('click', () => advance(-1));
  next.addEventListener('click', () => advance(1));
  gallery.addEventListener('keydown', event => {
    if (event.target !== gallery) return;
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault(); advance(event.key === 'ArrowRight' ? 1 : -1);
    } else if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault(); gallery.scrollTo({left: event.key === 'Home' ? 0 : gallery.scrollWidth, behavior: motion.matches ? 'auto' : 'smooth'});
    }
  });
  gallery.addEventListener('scroll', update, {passive: true});
  new ResizeObserver(update).observe(gallery);
  addEventListener('load', update);
  update();
})();
