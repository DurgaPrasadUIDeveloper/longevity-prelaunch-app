// FAQ accordion (28 Oct). Native <details>: keyboard (Enter/Space on the question), screen readers and no-script all work
// as is. This only animates the height when a row opens or closes (Web Animations, 0.4 s); with reduced motion the native
// instant toggle is left alone.
(function () {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  document.querySelectorAll(".faq-item").forEach((item) => {
    const q = item.querySelector(".faq-q");
    let anim = null;
    q.addEventListener("click", (e) => {
      if (reduced.matches || !item.animate) return;
      e.preventDefault();
      const start = item.offsetHeight;
      if (anim) anim.cancel();
      const opening = !item.open || item.dataset.closing === "1";
      if (opening) { item.dataset.closing = ""; item.open = true; }
      const end = opening ? item.scrollHeight : q.offsetHeight;
      if (!opening) item.dataset.closing = "1";
      anim = item.animate({ height: [start + "px", end + "px"] }, { duration: 400, easing: "cubic-bezier(.22, 1, .36, 1)" });
      anim.onfinish = () => { anim = null; if (!opening) { item.open = false; item.dataset.closing = ""; } };
      anim.oncancel = () => { anim = null; };
    });
  });
})();
