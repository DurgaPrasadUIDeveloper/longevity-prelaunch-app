// YODA Longevity hero: the Spline "Coming Soon Badge" (26 Oct). A frosted glass disc with the YODA symbol and a revolving
// ring of letters, over a real CSS blur of the photo behind it.
// Scene: assets/spline/coming-soon-badge.splinecode (self-hosted copy of https://prod.spline.design/2Ai-LSWQZM86nzzj/scene.splinecode).
// The text pill (.hero-badge) stays in the page for screen readers and is the fallback when the 3D can't run.
const RUNTIME = "https://cdn.jsdelivr.net/npm/@splinetool/runtime@2.0.111/build/runtime.js";
const SCENE = new URL("../spline/coming-soon-badge.splinecode", import.meta.url).href;
const DISC_AT_ZOOM1 = 0.546; // disc diameter / canvas height at zoom 1 (measured 26 Oct at 168 and 116 px; scales with the canvas)

const root = document.documentElement;
const box = document.getElementById("hero-badge3d");
const canvas = document.getElementById("hero-badge-canvas");
const heading = document.getElementById("hero-h");
const hero = document.querySelector(".hero");
let app = null;

// Desktop: top right under the header (CSS). Phones: just above the headline, left edge (set here from the layout).
function layout() {
  const phone = matchMedia("(max-width: 759px), (max-aspect-ratio: 6/5)").matches;
  if (phone) {
    const heroTop = hero.getBoundingClientRect().top;
    box.style.top = Math.round(heading.getBoundingClientRect().top - heroTop - box.offsetHeight - 8) + "px";
  } else box.style.top = "";
  if (app) app.setZoom(0.9 / DISC_AT_ZOOM1); // disc fills 90% of the box, rim included
}

async function webgpuReady() {
  if (!("gpu" in navigator)) return false;
  try { return !!(await navigator.gpu.requestAdapter()); } catch { return false; }
}

async function start() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return; // pill stays
  if (!(await webgpuReady())) return;
  try {
    const { Application } = await import(RUNTIME);
    app = new Application(canvas);
    await app.load(SCENE);
    app.setBackgroundColor("transparent");
    layout();
    new ResizeObserver(layout).observe(hero);
    const ring = app.findObjectByName("Text Ring");
    const badge = app.findObjectByName("Coming Soon Badge");
    const t0 = performance.now();
    (function tick(now) {
      const t = (now - t0) / 1000;
      if (ring) ring.rotation.z = -t * 0.35;                       // letters revolve, one turn every ~18 s
      // Slow liquid sway so light slides across the glass. Kept small (about 5 deg) so the letters, which sit 14 units in front
      // of the disc, never tip behind it and get frosted by the glass.
      if (badge) { badge.rotation.y = Math.sin(t * 0.55) * 0.09;
                   badge.rotation.x = Math.sin(t * 0.4 + 1) * 0.05; }
      requestAnimationFrame(tick);
    })(t0);
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add("badge-live")));
    window.YLBadge = app; // review hook
  } catch (err) {
    console.warn("Coming-soon badge could not start; showing the text badge.", err);
  }
}

start();
