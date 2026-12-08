// 4 Nov (Shali): phones keep "View the Horizon Assessment" within reach once the hero has gone: the hero's own button
// is mirrored as a bar fixed to the foot of the screen. It shows after the hero, and steps aside over the footer and
// while the menu or a dialog is open. Desktop never shows it (CSS).
(function () {
  var hero = document.getElementById("top"), src = hero && hero.querySelector(".hero-assess"), foot = document.querySelector("footer");
  if (!hero || !src) return;
  var bar = src.cloneNode(true); bar.className = "hero-assess home-assess-bar"; bar.setAttribute("aria-hidden", "true"); bar.tabIndex = -1;
  document.body.appendChild(bar);
  // review 40 (QC): it steps aside while you scroll down through a section and comes back when you scroll up,
  // so it does not sit over what you are reading.
  var pastHero = false, atFoot = false, ticking = false, down = false, lastY = scrollY;
  // 17 Nov (Shali, mobile QC): also step aside while another call to action is on screen, so two black buttons never stack
  var otherCtas = new Set();
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) otherCtas.add(e.target); else otherCtas.delete(e.target); });
      sync();
    }, { rootMargin: "0px 0px -4% 0px" });
    document.querySelectorAll(".qs-more, .cf-register, .pg-cta, .fc-cta, main [id^='open-register']").forEach(function (el) { if (el !== bar && !hero.contains(el)) io.observe(el); });
  }
  function measure() { ticking = false; var y = scrollY; if (y > lastY + 6) down = true; else if (y < lastY - 6) down = false; if (Math.abs(y - lastY) > 6) lastY = y; pastHero = hero.getBoundingClientRect().bottom <= 0; atFoot = !!foot && foot.getBoundingClientRect().top < innerHeight; sync(); }
  function sync() {
    var blocked = document.documentElement.classList.contains("menu-open") || !!document.querySelector("dialog[open]:not(#mobile-nav-panel)") || (document.getElementById("mobile-nav-panel") || {}).open;
    var ctaVisible = false; otherCtas.forEach(function (el) { if (el.getClientRects().length && getComputedStyle(el).visibility !== "hidden") ctaVisible = true; });
    var on = pastHero && !atFoot && !blocked && !ctaVisible && !down;
    bar.classList.toggle("is-on", on); bar.setAttribute("aria-hidden", String(!on)); bar.tabIndex = on ? 0 : -1;
  }
  addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(measure); } }, { passive: true });
  addEventListener("resize", measure); addEventListener("load", measure);
  new MutationObserver(sync).observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  document.querySelectorAll("dialog").forEach(function (d) { new MutationObserver(function () { setTimeout(measure, 60); }).observe(d, { attributes: true, attributeFilter: ["open"] }); });
  measure();
})();
