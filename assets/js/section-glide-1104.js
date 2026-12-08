// 4 Nov (Shali, Neko audit): homepage section links glide instead of jumping. CSS smooth scrolling stays off here
// (it upsets the pinned sections), so each click asks for one smooth scroll instead. It lands where the native jump
// did (the section's top edge), lets the header step aside for the trip (YLHeader.travel), updates the address and
// moves focus to the section heading. Links another script has already handled (Care panels, the logo) are left alone.
(function () {
  var reduced = matchMedia("(prefers-reduced-motion: reduce)");
  // 19 Nov (Shali: "the scroll stops leaving a lot of top space, reduce it for every scroll stop"): a section link used
  // to stop at the section's top edge, so the heading sat 100-200 px down the screen (the section's own top padding).
  // Every stop now puts the section heading a fixed, small distance under the header line: 96 px on desktop, 76 px on
  // phones (enough for the header to return without covering it). Shared with the menu (nav-fb-1117.js) as YLLandY.
  function landY(section) {
    var top = section.getBoundingClientRect().top + scrollY;
    var h = section.querySelector("h2, h1, h3");
    if (!h || !h.getClientRects().length) return Math.max(0, top);
    var gap = innerWidth < 768 ? 76 : 96;
    return Math.max(0, Math.max(top, h.getBoundingClientRect().top + scrollY - gap));
  }
  window.YLLandY = landY;
  // arriving from another page with a section in the address (for example /#care from the Horizon page) lands the same way
  addEventListener("load", function () {
    var id; try { id = decodeURIComponent(location.hash.slice(1)); } catch (err) { return; }
    var section = id && document.getElementById(id);
    if (!section || section.tagName !== "SECTION" || section.closest("[hidden]")) return;
    setTimeout(function () { var y = landY(section); if (window.lenis) window.lenis.scrollTo(y, { immediate: true, force: true }); else scrollTo(0, y); }, 80);
  });
  document.addEventListener("click", function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || a.classList.contains("yl-skip") || a.getAttribute("href").length < 2) return;
    var id; try { id = decodeURIComponent(a.getAttribute("href").slice(1)); } catch (err) { return; }
    var section = document.getElementById(id);
    if (!section || section.tagName !== "SECTION" || section.hidden || section.closest("[hidden]")) return;
    e.preventDefault();
    var y = landY(section);
    if (window.YLHeader) window.YLHeader.travel(y);
    scrollTo({ top: y, behavior: reduced.matches ? "auto" : "smooth" });
    history.pushState(null, "", "#" + id);
    var h = section.querySelector("h2");
    if (h) { if (!h.hasAttribute("tabindex")) h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
  });
})();
