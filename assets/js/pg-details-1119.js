// 19 Nov: 90-day programme cards open a details popup (Joey's "Who it's for" / "What's included"); Register hands off to the existing form.
(function () {
  var dlg = document.getElementById('pg-detail-dialog'), src = document.getElementById('pg-detail-data');
  if (!dlg || !src) return;
  var data; try { data = JSON.parse(src.textContent); } catch (_) { return; }
  var title = dlg.querySelector('#pg-detail-title'), who = dlg.querySelector('[data-pg-who]'), what = dlg.querySelector('[data-pg-what]');
  var reg = dlg.querySelector('#pg-detail-register'), opener = null, prevOverflow = null;
  function unlock() { if (prevOverflow !== null) { document.documentElement.style.overflow = prevOverflow; prevOverflow = null; } }
  function show(btn) {
    var d = data[btn.dataset.pgKey]; if (!d) return;
    opener = btn; title.textContent = d.title; who.textContent = d.who; what.textContent = d.what;
    reg.dataset.serviceTitle = d.title;
    if (prevOverflow === null) { prevOverflow = document.documentElement.style.overflow; document.documentElement.style.overflow = 'hidden'; }
    if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0; title.focus({ preventScroll: true });
  }
  function close() { if (dlg.open) dlg.close(); }
  document.querySelectorAll('#programs .pg-open').forEach(function (b) { b.addEventListener('click', function () { show(b); }); });
  dlg.querySelector('[data-pg-close]').addEventListener('click', close);
  dlg.addEventListener('click', function (e) { if (e.target === dlg) close(); });
  dlg.addEventListener('close', function () { unlock(); if (opener && opener.isConnected && !dlg.dataset.handoff) opener.focus({ preventScroll: true }); delete dlg.dataset.handoff; });
  reg.addEventListener('click', function () {
    dlg.dataset.handoff = '1'; close();
    if (window.YLRegister) window.YLRegister.open(reg);
  });
})();
