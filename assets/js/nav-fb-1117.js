// 17 Nov (Shali: "menu drop-down same as the reference", fontbarcelona.com style): the menu is a white panel that
// slides down from the top (0.5 s), keeps the wordmark centred and a grey close square where the menu square was,
// two columns of large mono capitals, and a small row at the foot. Phones: full screen, one column.
// Replaces /yesterday/assets/js/mobile-nav.js (kept on disk) on the homepage.
(() => {
  const menu = document.getElementById('mobile-nav-panel');
  const toggle = document.getElementById('mobile-nav-toggle');
  if (!menu || !toggle) return;
  const close = document.getElementById('mobile-nav-close');
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const DUR = 500;
  root.classList.add('nav-ready');
  toggle.hidden = false;
  // wordmark copy in the panel's top row
  const top = menu.querySelector('.mnav-top'), logo = document.querySelector('.masthead .hdr-logo');
  if (top && logo && !top.querySelector('.mnav-logo')) {
    const copy = logo.cloneNode(true); copy.classList.add('mnav-logo'); copy.removeAttribute('id');
    copy.querySelectorAll('[id]').forEach(n => n.removeAttribute('id'));
    copy.addEventListener('click', () => shut());
    top.prepend(copy);
  }
  let busy = false, saved = null;
  function lock() { saved = root.style.overflow; root.style.overflow = 'hidden'; }
  function unlock() { if (saved !== null) { root.style.overflow = saved; saved = null; } }
  function open() {
    if (menu.open || busy) return;
    window.YLHeader?.show?.();
    menu.hidden = false; menu.showModal(); menu.scrollTop = 0; lock();
    toggle.setAttribute('aria-expanded', 'true'); root.classList.add('menu-open');
    requestAnimationFrame(() => requestAnimationFrame(() => menu.classList.add('is-open')));
    close.focus({ preventScroll: true });
  }
  function shut(after) {
    if (!menu.open || busy) { if (after) after(); return; }
    busy = true; menu.classList.remove('is-open');
    setTimeout(() => {
      menu.close(); menu.hidden = true; unlock(); busy = false;
      toggle.setAttribute('aria-expanded', 'false'); root.classList.remove('menu-open');
      if (after) after(); else toggle.focus({ preventScroll: true });
    }, reduced.matches ? 0 : DUR);
  }
  toggle.addEventListener('click', open);
  close.addEventListener('click', () => shut());
  menu.addEventListener('cancel', e => { e.preventDefault(); shut(); });
  // a click below the panel (outside its box) closes it
  menu.addEventListener('click', e => { const r = menu.getBoundingClientRect(); if (e.target === menu && (e.clientY > r.bottom || e.clientY < r.top)) shut(); });
  menu.querySelectorAll('.mnav-links a').forEach(a => a.addEventListener('click', e => {
    const id = a.getAttribute('href'); if (!id || id[0] !== '#') return;
    e.preventDefault();
    shut(() => { const t = document.querySelector(id); if (t) { if (window.lenis) { window.lenis.start(); window.lenis.scrollTo(window.YLLandY ? window.YLLandY(t) : t, window.YLLandY ? { force: true } : { offset: -50, force: true }); } else t.scrollIntoView({ behavior: reduced.matches ? 'auto' : 'smooth' }); } history.replaceState(null, '', id); });
  }));
  const reg = document.getElementById('open-register-menu');
  if (reg) reg.addEventListener('click', () => shut(() => window.YLRegister?.open(reg)));
})();
