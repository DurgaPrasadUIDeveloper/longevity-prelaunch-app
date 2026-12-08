// Same direction thresholds, focus reveal and anchor-travel behaviour as home.
  (function () {
    var root = document.documentElement, head = document.getElementById("masthead"), menu = document.getElementById("mobile-nav-panel");
    var DOWN = 14, UP = 0, lastY = scrollY, acc = 0, hidden = false, ticking = false, travelling = false, idle = 0, maxT = 0;
    function set(v) { if (v !== hidden) { hidden = v; root.classList.toggle("hdr-hidden", v); } }
    function topZone() { return 80; } // within one header height of the top: always shown
    function check() {
      ticking = false;
      var y = scrollY, dy = y - lastY; lastY = y;
      if (y <= topZone()) { acc = 0; return set(false); }
      if (travelling || (menu && !menu.hidden)) { acc = 0; return; }
      if (dy === 0) return;
      if ((dy > 0) !== (acc > 0)) acc = 0;
      acc += dy;
      if (acc > DOWN) set(true); else if (acc < -UP) set(false);
    }
    addEventListener("scroll", function () {
      if (travelling) { clearTimeout(idle); idle = setTimeout(arrive, 250); }
      if (!ticking) { ticking = true; requestAnimationFrame(check); }
    }, { passive: true });
    var wantHidden = false;
    function arrive() { travelling = false; clearTimeout(maxT); lastY = scrollY; acc = 0; set(scrollY > topZone() && wantHidden); }
    head.addEventListener("focusin", function () { set(false); acc = 0; });
    window.YLHeader = {
      travel: function (toY) { // a section link is about to scroll the page
        // Travelling lasts until the scroll has settled (250 ms without scrolling); the first wait is longer because the mobile
        // menu closes before the page starts to move. The 6 s cap only guards against a scroll that never ends.
        wantHidden = toY == null || toY > topZone(); travelling = true; set(wantHidden);
        clearTimeout(idle); idle = setTimeout(arrive, 1500); clearTimeout(maxT); maxT = setTimeout(arrive, 6000);
      },
      show: function () { set(false); acc = 0; },
    };
    check();
  })();

// The hero finishes shrinking before it can leave the viewport. Its bottom,
// rather than raw scroll distance, controls the transition into the compact pill.
(() => {
  const root = document.documentElement;
  const head = document.getElementById('masthead');
  const hero = document.querySelector('.dd-hero');
  if (!head || !hero) return;
  root.classList.add('js');
  root.dataset.nav = 'pill';
  function measure() {
    const height = Math.ceil(head.getBoundingClientRect().height);
    root.style.setProperty('--yl-header-height', height + 'px');
    root.style.setProperty('--dd-nav-top', root.classList.contains('hdr-hidden') ? '0px' : height + 'px');
  }
  function update() {
    // A fixed threshold avoids feedback between the two header heights.
    const threshold = innerWidth <= 759 ? 88 : 96;
    const pastHero = hero.getBoundingClientRect().bottom <= threshold;
    head.classList.toggle('has-bar', pastHero);
    head.classList.toggle('is-light', pastHero);
    measure();
  }
  new ResizeObserver(measure).observe(head);
  new MutationObserver(measure).observe(root, {attributes:true, attributeFilter:['class']});
  addEventListener('scroll', update, {passive:true});
  addEventListener('resize', update);
  addEventListener('load', update);
  update();
})();
