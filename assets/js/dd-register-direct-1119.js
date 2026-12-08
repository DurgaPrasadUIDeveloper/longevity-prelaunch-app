// 19 Nov (Shali: "no need for drop-downs in the buttons here"). The two "Register your interest" buttons on the Horizon
// page (the hero card and the bar in the header) used to open a small list of Men / Women / Children first. They now
// open the register form straight away for the Horizon that is selected on the page. The option buttons stay in the
// markup (they carry the form wiring) but are never shown; the little arrow is hidden in dd-next-1119.css.
(() => {
  const interest = { male: 'Male Horizon', female: 'Female Horizon', junior: 'Junior Horizon Care' };
  const chosen = () => (document.querySelector('[data-horizon-tab][aria-selected="true"]') || {}).dataset?.horizonTab || 'male';
  document.querySelectorAll('.dd-register-picker').forEach(picker => {
    const summary = picker.querySelector('summary'); if (!summary) return;
    picker.open = false;
    summary.removeAttribute('aria-expanded');
    summary.setAttribute('aria-haspopup', 'dialog'); summary.setAttribute('aria-controls', 'register-dialog');
    const go = e => {
      e.preventDefault(); e.stopPropagation(); picker.open = false;
      const want = interest[chosen()];
      const option = [...picker.querySelectorAll('.dd-register-options [data-register]')].find(b => b.dataset.interest === want) || picker.querySelector('.dd-register-options [data-register]');
      if (option) option.click();
    };
    summary.addEventListener('click', go, true);
    summary.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') go(e); }, true);
    picker.addEventListener('toggle', () => { if (picker.open) picker.open = false; });
  });
})();
