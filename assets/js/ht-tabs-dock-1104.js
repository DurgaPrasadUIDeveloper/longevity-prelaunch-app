// 4 Nov (Shali): on phones the Men / Women / Children switch docks at the foot of the screen while you read "Inside
// your assessment", above the booking bar when that shows, and returns to its place outside the section.
(function () {
  var tabs = document.querySelector(".yl-detail-page #stations .ht-tabs"), section = document.getElementById("stations");
  if (!tabs || !section) return;
  var phone = matchMedia("(max-width: 767px)"), spacer = document.createElement("div"), booking = document.querySelector(".dd-booking");
  spacer.className = "ht-tabs-spacer"; tabs.before(spacer);
  var docked = false, ticking = false;
  function draw() {
    ticking = false;
    var anchor = spacer.getBoundingClientRect(), end = section.getBoundingClientRect().bottom;
    var want = phone.matches && anchor.top < 0 && end > innerHeight * .55;
    if (want !== docked) {
      docked = want; spacer.style.height = want ? tabs.offsetHeight + "px" : "";
      section.classList.toggle("ht-docked", want);
    }
    if (booking) document.documentElement.style.setProperty("--dd-booking-h", booking.offsetHeight + "px");
  }
  function schedule() { if (!ticking) { ticking = true; requestAnimationFrame(draw); } }
  addEventListener("scroll", schedule, { passive: true }); addEventListener("resize", schedule); phone.addEventListener("change", schedule);
  // a tab chosen from the docked bar shows its content from the start of the section
  tabs.addEventListener("click", function (e) {
    if (!docked || !e.target.closest("[data-horizon-tab]")) return;
    requestAnimationFrame(function () { var y = spacer.getBoundingClientRect().top + scrollY - 8; if (window.YLHeader) window.YLHeader.travel(y); scrollTo({ top: y, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); });
  });
  draw();
})();
