// 17 Nov: hover option 3 needs each card's height and its copy height to centre the copy on hover.
(() => {
  const cards = [...document.querySelectorAll('#quiet-story .qx-path')];
  function m() { cards.forEach(c => { const cp = c.querySelector('.qx-copy'); if (!cp) return; c.style.setProperty('--hc-card-h', c.clientHeight + 'px'); c.style.setProperty('--hc-copy-h', cp.scrollHeight + 'px'); }); }
  m(); addEventListener('resize', m); if (document.fonts) document.fonts.ready.then(m);
})();
