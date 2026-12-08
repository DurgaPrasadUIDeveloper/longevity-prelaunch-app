// Personalised programs (2 Nov): each [data-pg] element rises in once as it enters the view (stagger via --i in CSS).
(function () {
  var els = document.querySelectorAll("#programs [data-pg]");
  if (!els.length) return;
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    els.forEach(function (el) { el.classList.add("is-in"); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -12% 0px" });
  els.forEach(function (el) { io.observe(el); });
})();
