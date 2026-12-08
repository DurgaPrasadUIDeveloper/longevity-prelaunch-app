// Hero portal transition (v4, 26 Oct). GSAP ScrollTrigger pins the hero and scrubs one progress value p (0..1); render(p)
// places every layer from it, so the sequence is exact in both directions and nothing jumps.
//   0.00-0.24  the line around the YODA symbol draws in to the centre; the three points fade down
//   0.00-0.36  centred headline and paragraph fade upward softly as the portal rises
//   0.06-0.46  the symbol travels from the points bar to the middle of the screen and grows; the next section's image
//              appears inside its opening (a CSS mask of the inner shape, sized to the symbol every frame)
//   0.46-0.92  the symbol keeps growing, faster and faster, until its opening covers the whole screen
//   0.90-1.00  the full-screen image fades into section 02's Starlight canvas (v3, 27 Oct); section 02 shows over this frame
// Reduced motion: no travel or scaling, just a cross-fade to the next section.
(function () {
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  // Re-measuring is done by remeasure() below (on load and on real resizes), not ScrollTrigger's own resize/load hooks,
  // so the portal position can be carried across a resize (27 Oct). index.html also turns off CSS smooth scrolling: with
  // it, ScrollTrigger's scroll restore during a refresh animated and the pin came out wrong after a rotation.
  ScrollTrigger.config({ ignoreMobileResize: true, autoRefreshEvents: "DOMContentLoaded" });

  const hero = document.querySelector(".hero");
  const ul = document.querySelector(".hero-points");
  const deco = document.querySelector(".pts-deco");
  const line = document.querySelector(".pts-line");
  const decoMark = document.querySelector(".pts-mark");
  const mark = document.querySelector(".portal-mark");
  const img = document.querySelector(".portal-img");
  const dim = document.querySelector(".portal-dim");
  const next = document.querySelector(".next");
  const copy = [document.getElementById("hero-h"), document.querySelector(".hero-foot .hero-text")];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const RATIO = 720 / 1038;               // symbol height / width
  const HOLE_HALF = 180;                  // narrowest half-opening of the symbol, in its 1038-unit drawing (the inner cusps)

  // The opening of the symbol as a mask image, in the same 1038 x 720 frame as the symbol itself.
  const HOLE = "M519 615Q461 615 412.5 596Q364 577 328 542.5Q292 508 273 461.5Q262.9 436.79 258.17 409.68H258.22Q295.99 363.97 328.16 360Q295.99 356.03 258.22 310.32H258.17Q262.9 283.21 273 258.5Q292 212 328 177.5Q364 143 412.5 124Q461 105 519 105Q577 105 625.5 124Q674 143 709.5 177.5Q745 212 764.5 258.5Q774.86 283.21 779.72 310.32H779.67Q741.96 356.03 709.84 360Q741.96 363.97 779.67 409.68H779.72Q774.86 436.79 764.5 461.5Q745 508 709.5 542.5Q674 577 625.5 596Q577 615 519 615Z";
  const maskUrl = 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1038 720"><path fill="#fff" d="' + HOLE + '"/></svg>') + '")';
  img.style.webkitMaskImage = img.style.maskImage = maskUrl;

  const clamp = (v) => Math.min(1, Math.max(0, v));
  const seg = (p, a, b) => clamp((p - a) / (b - a));
  const inOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
  const easeIn = (t) => t * t * t;
  const lerp = (a, b, t) => a + (b - a) * t;

  let geo = null; // measured at rest (refresh): where the symbol starts, where it pauses, how big it ends
  function measure() {
    const W = innerWidth, H = innerHeight, phone = !deco || getComputedStyle(deco).display === "none";
    if (ul && deco) hero.style.setProperty("--pts-h", ul.offsetHeight + "px");
    let start;
    if (!phone) { const r = decoMark.getBoundingClientRect(), h = hero.getBoundingClientRect(); start = { cx: r.left + r.width / 2, cy: r.top - h.top + r.height / 2, w: r.width }; }
    else start = { cx: W / 2, cy: H - 56, w: 28 };   // phones have no points bar: the symbol rises from the foot of the screen
    const midW = Math.min(W * (W < 760 ? 0.62 : 0.38), H * 0.5 / RATIO);
    const halfDiag = Math.hypot(W, H) / 2;
    const endW = 1038 * (halfDiag / HOLE_HALF) * 1.04;  // the opening's narrowest point clears the screen corners
    geo = { W, H, phone, start, midW, endW };
  }

  function render(p) {
    if (!geo) return;
    const { W, H, phone, start, midW, endW } = geo;
    // 1. line converges to the centre, points fade down
    const tl = inOut(seg(p, 0, 0.24));
    if (line) { line.style.transform = `scaleX(${1 - tl})`; line.style.opacity = 1 - tl; }
    if (ul) { ul.style.opacity = 1 - tl; ul.style.transform = `translateY(${12 * tl}px)`; }
    // 2. Centred copy lifts gently along the portal’s vertical path, with a small stagger.
    copy.forEach((el, i) => {
      if (!el) return;
      const t = inOut(seg(p, i * 0.04, 0.3 + i * 0.04));
      el.style.opacity = 1 - t;
      el.style.transform = reduced ? "" : `translate3d(0, ${-48 * t}px, 0)`;
      el.style.filter = reduced || t === 0 ? "" : `blur(${3 * t}px)`;
    });
    const cx = W / 2, cy = H / 2;
    if (reduced) {
      const t = inOut(seg(p, 0.2, 0.8));
      img.style.opacity = t; img.style.webkitMaskImage = img.style.maskImage = "none";
      mark.style.opacity = 0; if (decoMark) decoMark.style.opacity = 1 - tl;
    } else {
      // 3. symbol travels to the centre and grows, then grows on until its opening covers the screen
      const t1 = inOut(seg(p, 0.06, 0.46)), t2 = easeIn(seg(p, 0.46, 0.92));
      let w = lerp(start.w, midW, t1);
      if (t2 > 0) w = midW * Math.pow(endW / midW, t2);
      const x = lerp(start.cx, cx, t1), y = lerp(start.cy, cy, t1);
      const h = w * RATIO, left = x - w / 2, top = y - h / 2;
      mark.style.width = w + "px";
      mark.style.transform = `translate3d(${left}px, ${top}px, 0)`;
      const appear = phone ? seg(p, 0.02, 0.14) : (p > 0.0005 ? 1 : 0);  // desktop: take over from the static symbol in place
      mark.style.opacity = appear * (1 - seg(p, 0.84, 0.95));
      if (decoMark) decoMark.style.opacity = p > 0.0005 ? 0 : 0.92;
      // 4. the next section's image inside the opening
      img.style.opacity = seg(p, 0.1, 0.24);
      if (p < 0.95) {
        img.style.webkitMaskImage = img.style.maskImage = maskUrl;
        img.style.webkitMaskSize = img.style.maskSize = `${w}px ${h}px`;
        img.style.webkitMaskPosition = img.style.maskPosition = `${left}px ${top}px`;
      } else img.style.webkitMaskImage = img.style.maskImage = "none"; // the opening is beyond the screen edges: show it whole
      const blur = !phone && t2 > 0 && t2 < 1 ? 1.6 * Math.sin(Math.PI * t2) : 0; // a breath of motion blur at full speed
      img.firstElementChild.style.filter = blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : "";
    }
    dim.style.opacity = 0.28 * inOut(seg(p, 0.06, 0.42));
    // Bronze 3D mark (portal-glass.js). Photographs and the portal opening remain in the DOM.
    if (!reduced && window.YLGlass?.ready) {
      const t1 = inOut(seg(p, 0.06, 0.46)), t2 = easeIn(seg(p, 0.46, 0.92));
      let w = lerp(start.w, midW, t1); if (t2 > 0) w = midW * Math.pow(endW / midW, t2);
      const x = lerp(start.cx, cx, t1), y = lerp(start.cy, cy, t1), h = w * RATIO;
      const appear = phone ? seg(p, 0.02, 0.14) : 1;
      const glassVisible = window.YLGlass.update({ p, left: x - w / 2, top: y - h / 2, w, h, ringOpacity: appear * (1 - seg(p, 0.84, 0.95)),
        imgOpacity: seg(p, 0.1, 0.24), dim: 0.28 * inOut(seg(p, 0.06, 0.42)), masked: p < 0.95 });
      if (glassVisible) mark.style.opacity = 0;
      // The canvas is clipped to the ring. The real DOM image stays visible through its opening,
      // so there is no full-screen exposure switch at the start or at the assessment handoff.
      img.firstElementChild.style.filter = "";
    }
    // 5. the full-screen photo fades into section 02's Starlight canvas (--as-scrim); section 02 shows on top of this frame
    const tn = inOut(seg(p, 0.9, 1));
    next.style.opacity = tn;
    next.style.visibility = tn > 0 ? "visible" : "hidden";
    setLive();
  }

  // Section 02 sits over the pinned hero's final position (assessment.css). From p 0.95 (the room fills the screen) it is
  // shown, with its gradient following the hero's (--as-k) and its copy fading in (--as-c), both driven by p: the same
  // frames play forwards and backwards, nothing pops. .is-live = fully settled at the end of the pin (focus target).
  // Holding it in place over the pinned hero is CSS (position: sticky, bottom = --as-stick), so the browser's scroll
  // thread keeps it registered with the fixed hero. 27 Oct: it used to be a scroll-handler translate, which lagged the
  // compositor by a frame on small scrolls and made the photo wiggle; that is why nothing here moves it any more.
  const story = document.getElementById("quiet-story");
  const assess = story ? null : document.getElementById("assessment");
  let st = null;
  function fitStick() { // section taller than the screen (phones): stick by its top, not its bottom
    if (assess) assess.style.setProperty("--as-stick", Math.min(0, innerHeight - assess.getBoundingClientRect().height) + "px"); // exact, not rounded
  }
  function setLive() {
    if (story) {
      // The new narrative takes over the dark final frame, before the assessment.
      story.style.setProperty("--story-handoff", inOut(seg(state.p, 0.9, 1)));
      return;
    }
    if (!assess || !st) return;
    const p = state.p, shown = p >= 0.95;
    assess.classList.toggle("is-shown", shown);
    // v3 (27 Oct): the section is a Starlight canvas; once the wash is mostly opaque the header treats it as light.
    const canvas = p >= 0.97;
    if (canvas !== assess.classList.contains("is-canvas")) {
      assess.classList.toggle("is-canvas", canvas);
      dispatchEvent(new CustomEvent("ylcanvas", { detail: { canvas } }));
    }
    assess.style.setProperty("--as-k", inOut(seg(p, 0.9, 1)).toFixed(4));
    assess.style.setProperty("--as-c", inOut(seg(p, 0.95, 0.985)).toFixed(4));
    const live = p >= 0.999 && scrollY >= portalEnd() - 2;
    if (live !== assess.classList.contains("is-live")) {
      assess.classList.toggle("is-live", live);
      dispatchEvent(new CustomEvent("ylassess", { detail: { live } }));
    }
  }
  document.documentElement.classList.add("portal-on");

  // Reading hold (28 Oct, Shali): after the portal settles, the pin runs on for HOLD more scroll so section 02 (heading and
  // cards) stays still before the page moves on to Wellness. Nothing is animated in the hold: the longer pin spacer moves the
  // section's natural place down and its CSS sticky keeps it at the top, so it is the same in both directions. Where the
  // heading and cards fit the screen (desktop, tablet) the hold is one screen; where they do not (phones) it is short, so
  // the cards below the fold are reached by normal scrolling and nothing feels stuck.
  const HOLD = 1, HOLD_TALL = 0.3;        // in screen heights
  const asGrid = assess && (assess.querySelector(".as-grid") || assess.querySelector("[data-as-grid]")); // 2 Nov: the Diagnostics section marks its grid with data-as-grid
  let portalLen = 0, holdLen = 0;         // set on every refresh, with the pin length
  function lengths() {
    portalLen = Math.round(innerHeight * 2.4);
    const tall = asGrid && asGrid.getBoundingClientRect().bottom - assess.getBoundingClientRect().top > innerHeight;
    holdLen = assess ? Math.round(innerHeight * (tall ? HOLD_TALL : HOLD)) : 0;
    return portalLen + holdLen;
  }
  const portalEnd = () => (st ? st.start + portalLen : 0); // p reaches 1 here: section 02 is settled, the hold begins

  const state = { p: 0 };
  measure();
  render(0);
  st = ScrollTrigger.create({
    trigger: hero, start: "top top", end: () => "+=" + lengths(), pin: true, anticipatePin: 1,
    invalidateOnRefresh: true, onRefresh: () => { measure(); render(state.p); },
    onUpdate: (self) => {
      const p = portalLen > 0 ? clamp((self.scroll() - self.start) / portalLen) : 0;
      if (p !== state.p) { state.p = p; render(p); } else setLive();
    },
  });
  addEventListener("scroll", setLive, { passive: true });
  setLive();
  fitStick();
  if (assess) new ResizeObserver(fitStick).observe(assess);
  // A real width change (window resize, rotation) re-measures at once instead of after ScrollTrigger's debounce, so the
  // pinned hero and the section never sit at two different sizes. Height-only changes (phone toolbars) are ignored.
  // The pin length follows the screen, so re-measure on a real resize and keep the same point of the portal (or the same
  // distance into section 02), not the same pixel offset. The position is recorded on every scroll at the current size:
  // by the time "resize" fires, the browser may already have clamped scrollY to the new page height. Phones ignore
  // height-only changes (toolbars showing/hiding), as before.
  const coarse = matchMedia("(pointer: coarse)").matches;
  // The portal and the hold are kept apart (28 Oct): their lengths scale differently, so one overall fraction would land a
  // reader in the hold back inside the portal after a rotation.
  let lastW = innerWidth, lastH = innerHeight, kept = { prog: 0, hold: 0, past: 0 };
  function keep() {
    if (innerWidth !== lastW || (!coarse && innerHeight !== lastH)) return;
    const pe = portalEnd();
    kept = { prog: portalLen > 0 ? clamp((scrollY - st.start) / portalLen) : 0, hold: holdLen > 0 ? clamp((scrollY - pe) / holdLen) : 0, past: scrollY - st.end };
  }
  function remeasure() { // re-measure, then restore the same portal position, in one task (nothing paints between)
    const k = kept;
    lastW = innerWidth; lastH = innerHeight;
    ScrollTrigger.refresh();
    scrollTo(0, k.past > 0 ? st.end + k.past : k.prog < 1 ? st.start + k.prog * portalLen : portalEnd() + k.hold * holdLen);
    fitStick(); keep();
  }
  addEventListener("scroll", keep, { passive: true });
  keep();
  addEventListener("resize", () => {
    fitStick();
    if (innerWidth !== lastW || (!coarse && innerHeight !== lastH)) remeasure();
  });
  addEventListener("load", remeasure);
  window.YLPortal = { render, state, measure, end: () => (st ? portalEnd() : null), holdLen: () => holdLen }; // end = where section 02 settles (start of the hold)
  addEventListener("ylglass", () => render(state.p)); // the glass module loads after this script
})();
