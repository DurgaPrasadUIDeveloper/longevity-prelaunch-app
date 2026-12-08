// 17 Nov: measures how far each Horizon card's copy must sit lowered so only the tags and title show (the line and
// button wait below, hidden); the CSS then glides it up on hover with transforms only. Re-measures on resize / fonts.
(() => {
  const cards = [...document.querySelectorAll('#quiet-story .qx-path')];
  if (!cards.length || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  function measure() {
    cards.forEach(card => {
      const copy = card.querySelector('.qx-copy'), title = card.querySelector('.qx-copy h3');
      if (!copy || !title) return;
      // 19 Nov: the tags line sits UNDER the title - measure from the last always-visible line (tags), not the title,
      // so the tags keep the card's bottom padding instead of being pushed to the edge.
      const visible = [...copy.children].filter(el => !el.matches('.qx-line, .qx-cta-label'));
      const last = visible[visible.length - 1] || title;
      const prev = copy.style.transform; copy.style.transform = 'none';
      const shift = Math.max(0, Math.round(copy.getBoundingClientRect().bottom - last.getBoundingClientRect().bottom));
      copy.style.transform = prev;
      card.style.setProperty('--hc-shift', shift + 'px');
    });
    document.documentElement.classList.add('hc-ready');
  }
  measure();
  addEventListener('resize', measure);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
})();
