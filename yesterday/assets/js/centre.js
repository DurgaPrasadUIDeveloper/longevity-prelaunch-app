// Inside the centre (27 Oct). Two jobs:
// 1. The "Enter the centre" control shows the Spline "Metallic Blackhole" YODA symbol (assets/spline/yoda-blackhole
//    .splinecode, the hero's black-hole scene, WebGPU export). It loads only when the section comes near, renders only while
//    on screen, and keeps the silver still for no WebGPU, reduced motion, ?still or a load error.
// 2. The gallery dialog: opens through the symbol (push-in, 28 Oct) and closes back out of it; Escape, close button, focus contained by
//    the native modal and returned to the portal; page scroll locked while open (the visitor stays where they were);
//    swipe (scroll-snap), arrow buttons, arrow keys and thumbnails.
const RUNTIME = "https://cdn.jsdelivr.net/npm/@splinetool/runtime@2.0.111/build/runtime.js";
const SCENE = new URL("../spline/yoda-blackhole.splinecode", import.meta.url).href;
const LOGO_W = 211; // the symbol's width in CSS px at zoom 1 (see hero-spline.js)

const section = document.getElementById("centre");
const portal = document.getElementById("open-centre");
const dlg = document.getElementById("centre-gallery");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
let syncSpline = () => {};

// ---- 1. Spline symbol in the portal ----
async function startSpline() {
  const canvas = document.getElementById("centre-spline");
  if (!canvas || reduced.matches || new URLSearchParams(location.search).has("still")) return;
  if (!("gpu" in navigator)) return;
  try { if (!(await navigator.gpu.requestAdapter())) return; } catch { return; }
  try {
    const { Application } = await import(RUNTIME);
    const app = new Application(canvas);
    let fittedWidth = 0, onScreen = false, ready = false, playing = true;
    const sync = () => {
      const active = onScreen && !document.hidden && !dlg.open && !reduced.matches;
      // Finish one genuine GPU frame before pausing a preloaded scene. Pausing at load()
      // left shader/pipeline work for the first scroll into view and could reveal an empty canvas.
      const render = !document.hidden && (!ready || active);
      if (render !== playing) { playing = render; render ? app.play() : app.stop(); }
      if (ready && active) section.classList.add("spline-live");
      if (reduced.matches) section.classList.remove("spline-live");
    };
    const firstFrame = () => {
      if (!fittedWidth) return;
      app.removeEventListener("rendered", firstFrame);
      ready = true; sync();
    };
    app.addEventListener("rendered", firstFrame);
    await app.load(SCENE);
    app.setBackgroundColor("transparent");
    const fit = () => { // fit the symbol to the disc and undo the export's ~14 px upward offset (scaled by zoom)
      if (!canvas.clientWidth || canvas.clientWidth === fittedWidth) return;
      fittedWidth = canvas.clientWidth;
      const z = (canvas.clientWidth * 0.62) / LOGO_W;
      app.setZoom(z);
      canvas.style.transform = `translate(-50%, calc(-50% + ${(14 * z).toFixed(1)}px))`;
    };
    fit(); new ResizeObserver(fit).observe(canvas);
    // Let the material animate continuously while visible. A late scene load also waits until
    // the gallery closes, so it cannot replace the still halfway through the zoom.
    syncSpline = sync;
    new IntersectionObserver((e) => { onScreen = e[0].isIntersecting; sync(); }).observe(section);
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener("change", sync);
    dlg.addEventListener("close", sync);
  } catch (err) {
    console.warn("Centre portal: Spline could not start; keeping the still.", err);
  }
}
if (section) {
  // Start only once scrolling has paused: the runtime's start-up interrupts a smooth scroll in progress (a nav link to the
  // centre stopped ~370 px short on phones, 27 Oct).
  let idle = 0;
  const whenIdle = () => { clearTimeout(idle); idle = setTimeout(() => { removeEventListener("scroll", whenIdle); startSpline(); }, 400); };
  const near = new IntersectionObserver((e) => {
    if (e[0].isIntersecting) { near.disconnect(); addEventListener("scroll", whenIdle, { passive: true }); whenIdle(); }
  }, { rootMargin: "100% 0px" });
  near.observe(section);
}

// ---- 2. Gallery ----
if (portal && dlg) {
  const track = document.getElementById("cg-track");
  const slides = [...track.children];
  const thumbs = [...dlg.querySelectorAll(".cg-thumb")];
  const prev = dlg.querySelector(".cg-prev"), next = dlg.querySelector(".cg-next");
  const now = document.getElementById("cg-now");
  let index = 0, oldOverflow = null, closing = false;

  const prepare = (i) => {
    // Load the current and next frame without starting all nine large images during the zoom.
    [slides[i], slides[i + 1]].forEach((slide) => {
      const img = slide && slide.querySelector("img");
      if (img) img.loading = "eager";
    });
  };

  const go = (i, smooth = true) => {
    i = Math.max(0, Math.min(slides.length - 1, i));
    prepare(i);
    track.scrollTo({ left: slides[i].offsetLeft, behavior: smooth && !reduced.matches ? "smooth" : "auto" });
  };
  function mark(i) {
    index = i; now.textContent = String(i + 1);
    slides.forEach((s, k) => s.classList.toggle("is-current", k === i));
    thumbs.forEach((t, k) => t.setAttribute("aria-current", String(k === i)));
    prev.disabled = i === 0; next.disabled = i === slides.length - 1;
    const t = thumbs[i], strip = t && t.parentElement; // keep the current thumbnail in view (only the strip scrolls)
    if (strip && (t.offsetLeft < strip.scrollLeft || t.offsetLeft + t.offsetWidth > strip.scrollLeft + strip.clientWidth))
      strip.scrollTo({ left: t.offsetLeft - strip.clientWidth / 2 + t.offsetWidth / 2, behavior: reduced.matches ? "auto" : "smooth" });
  }
  let raf = 0;
  track.addEventListener("scroll", () => {
    if (raf) return;
    raf = requestAnimationFrame(() => { raf = 0; const i = Math.round(track.scrollLeft / track.clientWidth); if (i !== index) mark(i); });
  }, { passive: true });
  prev.addEventListener("click", () => go(index - 1));
  next.addEventListener("click", () => go(index + 1));
  thumbs.forEach((t, k) => t.addEventListener("click", () => go(k)));
  dlg.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(index + 1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); go(index - 1); }
  });

  // Through the portal (28 Oct): the symbol scales up about its centre until its opening clears the screen corners, and the
  // gallery is clipped to a circle inside that opening growing by the same factor, so the gallery is always exactly "in" the
  // opening. One rAF loop sets both from one progress value (0 = section, 1 = through): CSS transitions on transform and
  // clip-path can run on different threads and drift apart while the page is busy (seen with the live Spline). Closing runs
  // it back to 0, the same frames in reverse, at the same scroll position; it can turn round mid-way. Reduced motion: the
  // gallery just appears (no push).
  const visual = portal.querySelector(".ct-visual");
  const bgImg = section.querySelector(".ct-bg img");
  const fades = [section.querySelector(".ct-copy"), portal.querySelector(".ct-label")];
  const HOLE = 0.18; // radius of a circle inside the symbol's opening, as a share of the symbol's width (the inner cusps)
  const DUR = 1000;
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const geo = { cx: 0, cy: 0, r0: 0, base: 1, push: 1 };
  let prog = 0, motionRaf = 0;
  function apply() {
    const e = ease(prog), sc = geo.base + (geo.push - geo.base) * e;
    visual.style.transform = `scale(${sc})`;
    dlg.style.clipPath = `circle(${(geo.r0 * sc).toFixed(2)}px at ${geo.cx}px ${geo.cy}px)`;
    dlg.style.opacity = Math.min(1, prog / 0.3).toFixed(3);     // the gallery fades into the opening, and out of it on the way back
    if (bgImg) bgImg.style.transform = `scale(${1 + 0.06 * e})`; // the photo eases forward a little
    fades.forEach((el) => el && (el.style.opacity = (1 - Math.min(1, prog / 0.4)).toFixed(3)));
  }
  function run(to, done) {
    cancelAnimationFrame(motionRaf);
    const from = prog, span = Math.abs(to - from) * DUR, t0 = performance.now();
    const step = (now) => {
      const k = span ? Math.min(1, (now - t0) / span) : 1;
      prog = from + (to - from) * k; apply();
      if (k < 1) motionRaf = requestAnimationFrame(step); else if (done) done();
    };
    motionRaf = requestAnimationFrame(step);
  }
  function clearMotion() {
    [visual, bgImg, dlg, ...fades].forEach((el) => el && ["transform", "clip-path", "opacity"].forEach((p) => el.style.removeProperty(p)));
    section.classList.remove("is-moving"); dlg.classList.remove("is-portal");
  }
  function measure(withBase) { // the symbol's centre, opening and push factor at the current layout (its rect is centred on it at any scale)
    const r = visual.getBoundingClientRect();
    geo.cx = r.left + r.width / 2; geo.cy = r.top + r.height / 2;
    geo.r0 = visual.offsetWidth * HOLE;                        // offsetWidth: not affected by the scale
    if (withBase) geo.base = r.width / visual.offsetWidth || 1; // start from the hover scale, no jump
    const far = Math.max(Math.hypot(geo.cx, geo.cy), Math.hypot(innerWidth - geo.cx, geo.cy), Math.hypot(geo.cx, innerHeight - geo.cy), Math.hypot(innerWidth - geo.cx, innerHeight - geo.cy));
    geo.push = (far / geo.r0) * 1.04;
  }
  function open() {
    if (dlg.open) return;
    measure(true);
    oldOverflow = document.documentElement.style.overflow; document.documentElement.style.overflow = "hidden";
    prepare(0);
    dlg.classList.remove("is-closing", "is-open");
    const motion = !reduced.matches;
    if (motion) { section.classList.add("is-moving"); dlg.classList.add("is-portal"); prog = 0; apply(); }
    dlg.showModal();
    syncSpline();
    go(0, false); mark(0);
    track.focus({ preventScroll: true });
    dlg.classList.add("is-open");
    if (motion) run(1, () => { dlg.style.removeProperty("clip-path"); }); // fully open: no clip on the gallery
  }
  function unlock() { if (oldOverflow !== null) { document.documentElement.style.overflow = oldOverflow; oldOverflow = null; } }
  function finish() {
    cancelAnimationFrame(motionRaf); prog = 0;
    dlg.classList.remove("is-open", "is-closing"); closing = false;
    clearMotion();
    unlock(); // at once, not only from the (queued) close event
    if (dlg.open) dlg.close();
  }
  function close() {
    if (!dlg.open || closing) return;
    closing = true;
    if (reduced.matches || !dlg.classList.contains("is-portal")) return finish();
    run(0, finish);
  }
  // Every way the gallery ends (our animation, or the browser closing it outright, e.g. a second Escape mid-animation) runs
  // this: stop the motion, clear its inline styles and release the page scroll (28 Oct audit: a close interrupted after a
  // resize could leave the page locked).
  dlg.addEventListener("close", () => {
    cancelAnimationFrame(motionRaf); prog = 0; closing = false;
    dlg.classList.remove("is-open", "is-closing");
    clearMotion();
    unlock();
    portal.focus({ preventScroll: true });
  });
  // Resizing while the gallery is open re-measures the symbol, so the way back still lines up with the opening.
  addEventListener("resize", () => {
    if (!dlg.open || !dlg.classList.contains("is-portal")) return;
    const base = geo.base; measure(false); geo.base = base;
    if (prog >= 1) dlg.style.removeProperty("clip-path"); else apply();
  });
  dlg.addEventListener("cancel", (e) => { e.preventDefault(); close(); }); // Escape plays the closing animation
  portal.addEventListener("click", open);
  document.getElementById("close-centre").addEventListener("click", close);
  window.YLCentre = { open, close, go }; // review hook
}
