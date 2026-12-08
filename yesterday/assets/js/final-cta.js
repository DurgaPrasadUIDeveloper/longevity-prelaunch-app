// Final CTA film (28 Oct). The still of the last frame is the base layer. When the section comes near, the right file is
// attached (portrait crop on tall screens, 16:9 otherwise); when at least a third is on screen it plays once, fading in over
// the still, and stops on its bright final frame (no loop). Muted, inline, no controls; never with reduced motion; if
// autoplay is refused or the file fails, the still simply stays. Off-screen it pauses.
(function () {
  const sec = document.getElementById("final-cta");
  const video = sec && sec.querySelector(".fc-video");
  if (!video || !("IntersectionObserver" in window)) return;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  if (reduced.matches) return;
  let attached = false, done = false;
  function attach() {
    if (attached) return; attached = true;
    const base = matchMedia("(max-aspect-ratio: 4/5)").matches ? video.dataset.srcTall : video.dataset.srcWide;
    // H.264 MP4 where supported (Safari, Chrome, Edge); VP9 WebM for browsers without H.264.
    video.src = base + (video.canPlayType('video/mp4; codecs="avc1.640028"') ? ".mp4" : ".webm");
    video.preload = "auto"; video.load();
  }
  video.addEventListener("playing", () => sec.classList.add("is-playing"));
  video.addEventListener("ended", () => { done = true; });
  video.addEventListener("error", () => sec.classList.remove("is-playing"));
  new IntersectionObserver((e) => { if (e[0].isIntersecting) attach(); }, { rootMargin: "60% 0px" }).observe(sec);
  new IntersectionObserver((e) => {
    if (e[0].isIntersecting && !done && !reduced.matches) { attach(); const p = video.play(); if (p && p.catch) p.catch(() => {}); }
    else if (!e[0].isIntersecting && !video.paused) video.pause();
  }, { threshold: 0.35 }).observe(sec);
})();
