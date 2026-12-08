// 4 Nov (Shali, Neko's Health Scan phone hero): on phones the hero photo starts as an inset card with rounded top
// corners and opens to the full width of the screen as it scrolls up, its corners easing to square. Scroll-linked,
// one rAF per frame; desktop and reduced motion are left alone.
(function () {
  var fig = document.querySelector(".yl-detail-page .dd-hero-scene");
  if (!fig) return;
  var phone = matchMedia("(max-width: 767px)"), reduced = matchMedia("(prefers-reduced-motion: reduce)");
  var start = 0, ticking = false;
  function measure() { fig.style.removeProperty("--dd-open"); start = fig.getBoundingClientRect().top + scrollY; draw(); }
  function draw() {
    ticking = false;
    if (!phone.matches || reduced.matches) { fig.style.removeProperty("--dd-open"); return; }
    var top = start - scrollY, from = start, to = Math.min(64, start * .2);
    var p = Math.max(0, Math.min(1, (from - top) / Math.max(1, from - to)));
    fig.style.setProperty("--dd-open", p.toFixed(3));
  }
  addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(draw); } }, { passive: true });
  addEventListener("resize", measure); addEventListener("load", measure);
  phone.addEventListener("change", measure); reduced.addEventListener("change", measure);
  measure();
})();
