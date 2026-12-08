// Beyond the Horizon + Care that follows the findings (30 Oct): rise-in reveal for [data-bh] / [data-cf], and the tabs used
// by Beyond option c (arrow keys move between tabs).
(function () {
  var care = document.querySelectorAll("#care [data-cf], #arriving [data-ar]");
  if (care.length) {
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) care.forEach(function (el) { el.classList.add("is-in"); });
    else { var cio = new IntersectionObserver(function (en) { en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); cio.unobserve(e.target); } }); }, { rootMargin: "0px 0px -12% 0px" });
      care.forEach(function (el) { cio.observe(el); }); }
  }
})();
(function () {
  var root = document.getElementById("beyond");
  if (!root) return;
  var els = root.querySelectorAll("[data-bh]");
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    els.forEach(function (el) { el.classList.add("is-in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -12% 0px" });
    els.forEach(function (el) { io.observe(el); });
  }

  var tabs = [].slice.call(root.querySelectorAll(".bh-tab"));
  var panels = tabs.map(function (t) { return document.getElementById(t.getAttribute("aria-controls")); });
  function select(i, focus) {
    tabs.forEach(function (t, j) { var on = i === j; t.setAttribute("aria-selected", String(on)); t.tabIndex = on ? 0 : -1; panels[j].classList.toggle("is-active", on); });
    if (focus) tabs[i].focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { select(i); });
    t.addEventListener("keydown", function (e) {
      var k = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (k) { e.preventDefault(); select((i + k + tabs.length) % tabs.length, true); }
    });
  });
  if (tabs.length) select(0);
})();
