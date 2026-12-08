// 18 Nov: Care chips swap the panel photo to that service's room when one exists (care-wide-1118.css).
document.querySelectorAll('#care .cf-tile').forEach(tile => {
  const fig = tile.querySelector('.cf-fig');
  if (!fig || !fig.querySelector('.cf-alt')) return;
  tile.querySelectorAll('.cf-chip').forEach(chip => {
    const key = chip.dataset.careService;
    const on = () => { if (fig.querySelector(`.cf-alt[data-for="${key}"]`)) fig.dataset.show = key; else delete fig.dataset.show; };
    const off = () => { delete fig.dataset.show; };
    chip.addEventListener('pointerenter', on); chip.addEventListener('focus', on);
    chip.addEventListener('pointerleave', off); chip.addEventListener('blur', off);
  });
});
