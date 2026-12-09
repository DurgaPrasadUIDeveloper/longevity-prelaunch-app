// The Horizon picker in the header: closes the open list, and shows the chosen Horizon's name, picture and prices.
// review 39: the waitlist form is gone; "Book your Horizon" goes to booking (inline script in diagnostics/index.html).
(() => {
  const pickers = [...document.querySelectorAll('.dd-register-picker')];
  let returnFocus = null;
  function close(except) { pickers.forEach(p => { if (p !== except) p.open = false; }); }
  pickers.forEach(p => {
    p.addEventListener('toggle', () => { if (p.open) close(p); });
    p.addEventListener('click', e => {
      if (!e.target.closest('[data-register]')) return;
      returnFocus = p.querySelector('summary');
      close();
    });
  });
  document.addEventListener('click', e => { if (!e.target.closest('.dd-register-picker')) close(); });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    const p = pickers.find(p => p.open);
    if (p) { close(); p.querySelector('summary').focus(); e.preventDefault(); }
  });
  function sync() {
    const value = document.body.dataset.horizonPathway || 'male';
    const data = {
      male: ['Horizon for Men', 'About 150 minutes', 'male-supplied-transparent.webp', '₹22,500', '₹25,000'],
      female: ['Horizon for Women', 'About 150 minutes', 'female-supplied-transparent.webp', '₹22,500', '₹25,000'],
      junior: ['Horizon for Children', 'Ages 7 to 17', 'junior-frosted.webp', '₹18,000', '₹20,000']
    }[value];
    // 3 Dec QC: show the founding offer the same way as the home cards and booking page (offer + regular price struck).
    const priceHtml = (lead) => lead + ' · Founding offer ' + data[3] + ' <s style="margin-left:.55em;font-size:.62em;opacity:.55;vertical-align:.12em;text-decoration-thickness:1px" aria-label="Regular price ' + data[4] + '">' + data[4] + '</s>';
    document.querySelector('[data-booking-title]').textContent = data[0];
    document.querySelector('[data-booking-meta]').innerHTML = data[3] + ' <s style="opacity:.6;margin-left:4px" aria-label="Regular price ' + data[4] + '">' + data[4] + '</s>';
    document.querySelector('.dd-booking-product img').src = '/assets/img/horizon-gold/' + data[2];
    document.querySelector('[data-scan-price]').innerHTML = priceHtml(data[1]);
  }
  document.addEventListener('horizonchange', sync);
  sync();
})();
