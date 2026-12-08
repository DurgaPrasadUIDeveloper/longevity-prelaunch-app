// Still Horizon live 3D hero: website adapter for mountStillHorizon (04_Working/Still Horizon - Live 3D - 2026-10-23).
// The headline, text and buttons stay as HTML; this module only owns the canvas, the motion button and the fallbacks.
// Loaded after first paint, so it never blocks the headline, CTA or navigation.

const hero = document.querySelector(".hero");
const stage = document.getElementById("hero-stage");
const copy = hero.querySelector(".hero-inner");
const heading = document.getElementById("hero-h");
const masthead = document.getElementById("masthead");
const motionBtn = document.getElementById("hero-motion");
const motionText = motionBtn && motionBtn.querySelector(".hero-motion-text"); // the pause/play button is optional (removed 23 Oct at Shali's request)
const reducedQuery = matchMedia("(prefers-reduced-motion: reduce)");
const params = new URLSearchParams(location.search);

let controller = null;
let mounting = null;
let mounts = 0;

// Logo outline in model units (tip to tip, top to bottom), from the original path at 0.65 scale.
const LOGO_W = 1038 * 0.65;
const LOGO_H = 720 * 0.65;
const TAN = Math.tan((34 / 2) * Math.PI / 180); // camera fov 34°
// Mirrors the module's own base camera distance, so framing can be expressed as a multiple of it.
const baseDistance = (w, h) => (w < 650 ? Math.max(1050, 1190 / (w / h)) : Math.max(1250, 1400 / (w / h)));

// Camera framing, measured from the real layout: distance (> 1 = smaller logo) and the logo's on-screen
// centre offset as a fraction of the hero (x right, y up). Only the camera moves; the model is never changed.
export function framingFor(w, h) {
  if (params.get("frame") === "center") return { distance: 1.08, x: 0, y: 0 }; // artwork renders (share image), no copy
  const heroBox = hero.getBoundingClientRect();
  const top = masthead.getBoundingClientRect().height + 20; // keep the glass clear of the header
  const textTop = heading.getBoundingClientRect().top - heroBox.top;
  const cs = getComputedStyle(copy);
  const left = parseFloat(cs.paddingLeft) + Math.max(0, (w - copy.offsetWidth) / 2);
  const right = w - left;
  const unitPx = h / (2 * baseDistance(w, h) * TAN); // screen px per model unit at distance 1
  const fit = (logoH) => ({ distance: (LOGO_H * unitPx) / logoH, logoW: logoH * LOGO_W / LOGO_H });
  let logoH, cx, cy;

  const foot = copy.querySelector(".hero-foot");
  if (w / h >= 1.2) {
    // v2 (26 Oct): desktop logo centred in the hero below the header, a little larger (v1 split framing kept below).
    // The copy sits centred below it, so the logo fills the band between the header and the headline.
    const band = textTop - 32 - top;
    logoH = Math.max(h * 0.24, Math.min(h * 0.56, w * 0.5 * LOGO_H / LOGO_W, band));
    cx = w / 2;
    cy = top + band / 2;
  } else if (w / h >= 1.2 && foot && textTop < h * 0.35) {
    // Wide split layout (Shali's Figma hero, 23 Oct): headline top left, body + CTA bottom left, logo on the right.
    // The light is the centre line: its horizon sits midway between the headline and the body + CTA group.
    // Layout positions only (offsetTop), so the group's fade-up offset never moves the camera (no jump at reveal).
    const innerTop = copy.getBoundingClientRect().top - heroBox.top;
    const headBottom = innerTop + heading.offsetTop + heading.offsetHeight;
    const footTop = innerTop + foot.offsetTop;
    let textRight = left;
    for (const el of foot.children) {
      if (el.hidden || getComputedStyle(el).display === "none") continue;
      const range = document.createRange(); range.selectNodeContents(el);
      textRight = Math.max(textRight, range.getBoundingClientRect().right - heroBox.left);
    }
    const gap = Math.max(40, w * 0.03);
    const exitRoom = Math.max(w * 0.13, 120);
    const logoRight = Math.min(right, w - exitRoom);
    const byWidth = (logoRight - textRight - gap) * LOGO_H / LOGO_W;
    logoH = Math.max(h * 0.24, Math.min(h * 0.45, byWidth));
    const { logoW } = fit(logoH);
    cx = logoRight - logoW / 2;
    cy = Math.max(top + logoH / 2, Math.min((headBottom + footTop) / 2, footTop - 40));
  } else if (w / h >= 1.2) {
    // Wide: text column on the left, logo on the right; the light travels above the headline.
    let textRight = left;
    for (const el of copy.children) {
      if (el.hidden || el.classList.contains("rv")) continue;
      const range = document.createRange(); // text extent, not the block's full width
      range.selectNodeContents(el);
      textRight = Math.max(textRight, range.getBoundingClientRect().right - heroBox.left);
    }
    const gap = Math.max(40, w * 0.03);
    // Exit runway: keep a stretch of the accelerating ray visible right of the logo before it leaves the screen.
    const exitRoom = Math.max(w * 0.13, 120);
    const logoRight = Math.min(right, w - exitRoom);
    const byWidth = (logoRight - textRight - gap) * LOGO_H / LOGO_W;
    const byHeight = Math.min(h * 0.56, 2 * (textTop - 36 - top));
    logoH = Math.max(h * 0.24, Math.min(byWidth, byHeight));
    const { logoW } = fit(logoH);
    cx = logoRight - logoW / 2;
    const slack = Math.max(0, textTop - 36 - (top + logoH / 2));
    cy = top + logoH / 2 + slack * 0.35;
  } else {
    // Portrait and square: artwork above the text, centred horizontally (equal room for the ray in and out).
    // Spacing pass (23 Oct): the logo-to-headline gap is about two thirds of what centring in the band would give
    // (never below 52 px, never larger than before), so it adapts to each screen height; it never rises into the header.
    const band = Math.max(h * 0.16, textTop - 28 - top);
    logoH = Math.min(band, w * (w < 600 ? 0.6 : 0.56) * LOGO_H / LOGO_W);
    cx = w * 0.5;
    const centredGap = textTop - (top + band / 2 + logoH / 2);
    const gapToHead = Math.min(centredGap, Math.max(52, centredGap * 0.67));
    cy = Math.max(top + logoH / 2, textTop - gapToHead - logoH / 2);
  }
  const { distance } = fit(logoH);
  return { distance, x: cx / w - 0.5, y: 0.5 - cy / h };
}

// Entrance sequence (23 Oct): the headline appears on the exact frame the arriving light enters the O and starts to
// slow down (the scene's phase change), then the body + CTA fade up shortly after. Once only; never on later loops.
// html.seq (set in <head> unless reduced motion) hides them; any fallback or slow start reveals everything at once.
const FOOT_DELAY = 550;
let headShown = false, footShown = false, failsafe = null;
function revealHead() { if (headShown) return; headShown = true; hero.classList.add("reveal-head"); setTimeout(revealFoot, FOOT_DELAY); }
function revealFoot() { if (footShown) return; footShown = true; hero.classList.add("reveal-foot"); clearTimeout(failsafe); }
function revealAll() { headShown = true; hero.classList.add("reveal-head"); revealFoot(); }
function onSceneState(state) {
  setButton(state);
  if (!headShown && state && state.phase !== "intro" && !/^arrival (approach|entry)$/.test(state.phase)) revealHead();
}
if (!document.documentElement.classList.contains("seq")) revealAll();
// Loading guard: if the live scene is not running within 4 s, show the text now rather than wait for the light.
const loadGuard = setTimeout(() => { if (!controller) revealAll(); }, 4000);

function setButton(state) {
  if (!motionBtn) return;
  const playing = !!(state && state.playing);
  motionBtn.setAttribute("aria-label", playing ? "Pause motion" : "Play motion");
  motionText.textContent = playing ? "Pause motion" : "Play motion";
  motionBtn.classList.toggle("is-paused", !playing);
}

function showFallback(reason) {
  revealAll();
  hero.classList.add("is-fallback");
  hero.classList.remove("is-live", "is-loading");
  hero.dataset.heroState = reason;
  if (motionBtn) motionBtn.hidden = reason !== "reduced";
  if (reason === "reduced") setButton({ playing: false });
}

async function mount({ play = false } = {}) {
  if (controller) return controller;
  if (mounting) return mounting;
  hero.classList.add("is-loading");
  mounting = (async () => {
    try {
      if (params.has("nowebgl")) throw new Error("WebGL disabled for review (?nowebgl)");
      // Check for hardware WebGL before loading three. Devices without it, or with only a software renderer
      // (major performance caveat), get the approved still instead of a heavy glass scene. ?force3d overrides for review.
      const probe = document.createElement("canvas");
      const strict = params.has("force3d") ? {} : { failIfMajorPerformanceCaveat: true };
      const gl = probe.getContext("webgl2", strict) || probe.getContext("webgl", strict);
      if (!gl) throw new Error("Hardware WebGL unavailable");
      const info = gl.getExtension("WEBGL_debug_renderer_info");
      const gpu = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      if (!params.has("force3d") && /swiftshader|llvmpipe|softpipe|software|basic render/i.test(gpu)) throw new Error("Software WebGL renderer: " + gpu);
      const { mountStillHorizon } = await import("./still-horizon/still-horizon.js?v=2-1026");
      controller = mountStillHorizon(stage, {
        captureWheel: false,
        intro: false, // v2 (26 Oct): no opening scale-down; the logo starts at its resting size
        maxPixelRatio: innerWidth < 760 ? 3 : 2, // v2 (26 Oct): full native sharpness (phones are 3x; v1: 1.5 everywhere)
        framing: framingFor,
        onState: onSceneState,
      });
      mounts++;
      const canvas = stage.querySelector("canvas");
      canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); unmount(); showFallback("context-lost"); }, { once: true });
      if (play) controller.play();
      // Reveal the canvas once it has painted, so there is no flash of an empty frame.
      requestAnimationFrame(() => requestAnimationFrame(() => {
        if (!controller) return;
        hero.classList.remove("is-loading", "is-fallback");
        hero.classList.add("is-live");
        clearTimeout(loadGuard);
        // Failsafe only for stalls (tab hidden or hero offscreen through the intro): keep waiting while hidden.
        const arm = (ms) => { failsafe = setTimeout(() => (document.hidden ? arm(3000) : headShown ? revealFoot() : revealAll()), ms); };
        arm(14000);
        hero.dataset.heroState = "live";
        if (motionBtn) motionBtn.hidden = false;
      }));
      return controller;
    } catch (err) {
      console.warn("Still Horizon 3D could not start; showing the static artwork.", err);
      controller = null;
      showFallback("webgl-unavailable");
      return null;
    } finally {
      mounting = null;
    }
  })();
  return mounting;
}

function unmount() {
  if (!controller) return;
  controller.destroy();
  controller = null;
  hero.classList.remove("is-live");
}

motionBtn && motionBtn.addEventListener("click", () => {
  if (!controller) { mount({ play: true }); return; } // Reduced motion: explicit Play starts the live scene.
  controller.getState().playing ? controller.pause() : controller.play();
});

// Re-fit the camera when the copy reflows without the hero changing size (fonts arriving, text wrapping).
const refit = () => controller && controller.resize();
new ResizeObserver(refit).observe(copy);
document.fonts && document.fonts.ready.then(refit);

// Reduced motion shows the approved still by default; motion only on an explicit Play.
function start() {
  if (reducedQuery.matches && !params.has("motion")) showFallback("reduced");
  else mount();
}
reducedQuery.addEventListener("change", (e) => { if (e.matches && !controller) showFallback("reduced"); });

// Back/forward cache: release the GPU when the page is hidden, rebuild it when shown again.
addEventListener("pagehide", (e) => { if (e.persisted) unmount(); });
addEventListener("pageshow", (e) => { if (e.persisted && !controller && hero.dataset.heroState === "live") mount(); });

// Hooks for QC (remount checks). Not used by the page itself.
window.YLHero = {
  mount, unmount,
  remount: async () => { unmount(); return mount(); },
  get controller() { return controller; },
  get mounts() { return mounts; },
  canvases: () => stage.querySelectorAll("canvas").length,
  framing: () => framingFor(stage.clientWidth, stage.clientHeight),
};

const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 1));
if (document.readyState === "complete") idle(start, { timeout: 600 });
else addEventListener("load", () => idle(start, { timeout: 600 }), { once: true });
