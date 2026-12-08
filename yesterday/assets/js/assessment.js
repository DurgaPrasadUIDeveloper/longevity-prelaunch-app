// Section 02 (27 Oct, v3 visual overview). Two small jobs:
// 1. Entrance: the image tiles around the headline settle, and the overview cards stagger in, once the section is really
//    in place (after the portal settles it, or on scroll when the portal is not running) and on screen. Opacity and
//    transform only, played once; reduced motion and no-script show the final layout (CSS).
// 2. The header's "The assessment" link scrolls to the end of the portal and then focuses the headline.
// The overview cards open the native details drawer below; the complete content also has a no-script fallback.
(function () {
  // Home belongs to the page, including the current diagnostics assembly, which
  // has replaced the old #assessment section. A native fragment jump targets the
  // hero's pinned end position, so explicitly return to document position zero.
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let focusPending = false;
  const home = document.querySelector('.hdr-logo[href="#top"]');
  if (home) home.addEventListener('click', (e) => {
    e.preventDefault();
    focusPending = false;
    history.replaceState(null, '', location.pathname + location.search);
    if (window.YLHeader) YLHeader.travel(0);
    scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  });
  const root = document.getElementById("assessment");
  if (!root) {
    // The portal restores its scroll position on load. Reapply current-page
    // deep links afterwards, including return links from the legal pages.
    if (location.hash) addEventListener('load', () => setTimeout(() => {
      let id;
      try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
      const section = document.getElementById(id);
      if (!section || section.hidden || section.closest('[hidden]')) return;
      if (window.YLCareStory?.land(id)) return;
      if (['beyond', 'assess-h'].includes(id) && window.YLDiagnostics) {
        window.YLDiagnostics.overview();
        requestAnimationFrame(() => section.scrollIntoView({block: 'center', behavior: 'auto'}));
        return;
      }
      const y = id === 'top' ? 0 : Math.max(0, section.getBoundingClientRect().top + scrollY);
      if (window.YLHeader) YLHeader.travel(y);
      scrollTo({top: y, behavior: 'auto'});
    }, 80));
    return;
  }
  const top = root.querySelector(".as-top"), grid = root.querySelector(".as-grid");
  const portalOn = () => !document.getElementById("quiet-story") && document.documentElement.classList.contains("portal-on");
  const ready = () => !portalOn() || root.classList.contains("is-live");

  // Reveal each part once the section is ready and the part is at least partly visible.
  const pending = new Set([top, grid].filter(Boolean));
  const seen = new Set();
  function tryReveal() {
    if (!ready()) return;
    seen.forEach((el) => { el.classList.add("is-in"); pending.delete(el); });
    if (!pending.size) io.disconnect();
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) seen.add(e.target); else seen.delete(e.target); });
    tryReveal();
  }, { threshold: 0.15 });
  pending.forEach((el) => io.observe(el));
  addEventListener("ylassess", tryReveal); // portal.js: the section has settled at the end of the pin

  // Header link: scroll to the end of the portal (where the section shows), then move focus to the headline once it is
  // visible (portal.js fires "ylassess" when the section takes over).
  const heading = document.getElementById("assess-h");
  const focusHeading = () => { focusPending = false; heading.focus({ preventScroll: true }); };
  addEventListener("ylassess", (e) => { if (e.detail.live && focusPending) focusHeading(); });
  document.querySelectorAll('.hdr-nav a[href="#assessment"], .mobile-nav-panel a[href="#assessment"], a.plan-link[href="#assessment"], .ft-nav a[href="#assessment"], a.faq-link[href="#assessment"]').forEach((link) => link.addEventListener("click", (e) => {
    e.preventDefault();
    // The end of the portal pin (the section is held there with sticky, so its own rect would read as the screen top).
    const end = portalOn() && window.YLPortal ? window.YLPortal.end() : null;
    const y = end != null ? end : root.getBoundingClientRect().top + scrollY;
    if (window.YLHeader) YLHeader.travel(y); // 28 Oct: the header steps aside for the journey
    scrollTo({ top: y, behavior: reduced ? "auto" : "smooth" });
    history.replaceState(null, "", "#assessment");
    if (!portalOn() || root.classList.contains("is-live")) focusHeading();
    else focusPending = true;
  }));

  // Section links below the portal (27 Oct audit): scroll so the section starts under the fixed header, then move focus to
  // its heading (tabindex -1, no scroll) so keyboard and screen-reader users land in the section too.
  ['wellness', 'centre', 'myhealth', 'packages', 'faq'].forEach((id) => {
    const section = document.getElementById(id);
    if (!section) return;
    const heading = section.querySelector('h2');
    document.querySelectorAll(`.hdr-nav a[href="#${id}"], .mobile-nav-panel a[href="#${id}"], a.plan-link[href="#${id}"], .ft-nav a[href="#${id}"], a.faq-link[href="#${id}"]`).forEach((link) => link.addEventListener('click', (e) => {
      e.preventDefault();
      focusPending = false;
      history.replaceState(null, '', `#${id}`);
      landOn(section);
      if (heading) { if (!heading.hasAttribute('tabindex')) heading.setAttribute('tabindex', '-1'); heading.focus({ preventScroll: true }); }
    }));
  });

  // Scroll to a section and make sure it actually lands (27 Oct, premium pass): the target is re-measured while scrolling,
  // and if the smooth scroll stalls or the page shifts (late images, a slow first 3D frame on the centre portal) it carries on
  // to the true position. Any touch, wheel or key from the visitor hands control back to them at once.
  let landing = 0;
  function landOn(section, instant) {
    const masthead = document.getElementById('masthead');
    // Full-bleed photo sections (the centre) start under the glass header; the others start below it.
    const target = () => Math.max(0, Math.min(document.documentElement.scrollHeight - innerHeight,
      section.getBoundingClientRect().top + scrollY - (section.dataset.underHeader != null ? 0 : headerClear())));
    // 28 Oct: the masthead now also holds the announcement strip, which is tucked away below the top of the page, so the
    // clearance is the header bar plus the safe area, not the masthead's full height.
    function headerClear() { const bar = masthead && masthead.querySelector('.hdr'); return bar ? bar.offsetHeight + parseFloat(getComputedStyle(masthead).paddingTop) : 0; }
    const behavior = reduced || instant ? 'auto' : 'smooth';
    const run = ++landing, t0 = performance.now();
    let lastY = scrollY, still = 0;
    const stop = () => { if (landing === run) landing++; };
    ['wheel', 'touchstart', 'keydown'].forEach((t) => addEventListener(t, stop, { once: true, passive: true }));
    if (window.YLHeader) YLHeader.travel(target()); // 28 Oct: hidden for the journey and on arrival, so the heading stays clear
    scrollTo({ top: target(), behavior });
    const check = () => {
      if (landing !== run || performance.now() - t0 > 6000) return;
      const off = Math.abs(target() - scrollY);
      if (off < 2) return stop();
      still = Math.abs(scrollY - lastY) < 1 ? still + 1 : 0; lastY = scrollY;
      if (still >= 3) { still = 0; scrollTo({ top: target(), behavior }); } // stalled: continue to the (re-measured) target
      setTimeout(check, 120);
    };
    setTimeout(check, 200);
  }

  // Deep links (28 Oct audit): opening the page at /#packages, /#faq etc. used to leave the visitor at the top, because the
  // portal re-measures on load and restores its own scroll position over the browser's anchor jump. After that settles,
  // land on the section in the address (the assessment at the end of the portal), instantly and without moving focus.
  addEventListener('load', () => setTimeout(() => {
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
    const section = id && document.getElementById(id);
    if (!section || section.hidden || !section.matches('section, footer')) return;
    if (id === 'assessment') {
      const end = portalOn() && window.YLPortal ? window.YLPortal.end() : null;
      if (window.YLHeader) YLHeader.travel(end);
      scrollTo(0, end != null ? end : section.getBoundingClientRect().top + scrollY);
    } else landOn(section, true);
  }, 60));

  // The mobile menu lives in assets/js/mobile-nav.js (27 Oct, full-screen).
})();

// Each overview card owns its complete details. Native dialog provides inert background and keyboard containment.
(function () {
  const drawer = document.getElementById('assessment-drawer');
  const content = document.getElementById('assessment-content');
  if (!drawer || !content) return;
  const groups = JSON.parse(content.textContent);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let opener = null, closing = false, oldOverflow = '', oldPadding = '';
  const material = (name) => {
    const span = document.createElement('span'); span.className = 'msr sl'; span.setAttribute('aria-hidden', 'true'); span.style.setProperty('--sl', `url(/assets/icons/sl/${name}.svg)`); return span; // Streamline Flex (30 Oct)
  };
  function pointIcon(text, fallback) {
    if (/urine|kidney|filtration|albumin/i.test(text)) return 'water_drop';
    if (/ECG|blood pressure|pulse|heart rate|cholesterol|coronary/i.test(text)) return 'monitor_heart';
    if (/spirometry|breathing|lung|VO₂|VO2|exercise/i.test(text)) return 'pulmonology';
    if (/muscle|body|circumference|fat|waist/i.test(text)) return 'scale';
    if (/retina|cornea|vision|eye|acuity|refraction/i.test(text)) return 'ophthalmology';
    if (/dental|gum|oral|tissue/i.test(text)) return 'dentistry';
    if (/hearing|ear|frequenc/i.test(text)) return 'hearing';
    if (/glasses|prescription|lensomet/i.test(text)) return 'eyeglasses';
    if (/skin|facial|face/i.test(text)) return 'face';
    return fallback || 'science';
  }
  function open(button) {
    const group = groups[button.dataset.assessment]; if (!group || drawer.open || closing) return;
    opener = button;
    document.getElementById('assessment-drawer-title').textContent = group.title;
    document.getElementById('assessment-drawer-description').textContent = group.description;
    document.getElementById('assessment-drawer-image').src = button.querySelector('.as-thumb').src;
    const list = document.getElementById('assessment-drawer-tests'); list.replaceChildren();
    group.tests.forEach((item) => {
      // 28 Oct: a test is a string, or { text, applies } where "applies" says who it is for (e.g. women, where clinically
      // appropriate). Approved male/female differences can be added this way later, without separate plan tiers.
      const test = typeof item === 'string' ? item : item.text;
      const row = document.createElement('li'), icon = document.createElement('span'), text = document.createElement('span');
      icon.className = 'ad-test-icon'; icon.append(material(pointIcon(test, group.icon))); text.textContent = test;
      if (item.applies) { const ap = document.createElement('span'); ap.className = 'ad-applies'; ap.textContent = item.applies; text.append(ap); }
      row.append(icon, text); list.append(row);
    });
    // Equipment (27 Oct, Sudhakar asked to show the machines): generic names from the 10 Oct focus-areas source.
    const equip = document.getElementById('assessment-drawer-equipment');
    // Equipment rows (28 Oct): { type, use } shows the equipment type and one line. A matched model adds maker, model and a
    // product photo, and shows ONLY with verified: true (model named by Sudhakar/Pragathi for the centre AND an official
    // manufacturer photo; sources in 05_Assets/Assessment equipment photos - 2026-10-28/). No photo = no image box at all.
    if (equip) equip.replaceChildren(...(group.equipment || []).map((item) => {
      const li = document.createElement('li'), e = typeof item === 'string' ? { type: item } : item;
      const named = e.verified && (e.maker || e.model);
      if (e.verified && e.photo) {
        const fig = document.createElement('span'); fig.className = 'ad-eq-photo';
        const img = document.createElement('img'); img.alt = ''; img.width = 96; img.height = 96; img.decoding = 'async';
        // A photo that fails to load is removed with its box, so the row falls back to name + line only (28 Oct).
        img.addEventListener('error', () => { fig.remove(); li.classList.remove('has-photo'); }, { once: true });
        img.src = e.photo;
        fig.append(img); li.append(fig); li.classList.add('has-photo');
      }
      const body = document.createElement('span'); body.className = 'ad-eq-body';
      const head = document.createElement('span'); head.className = 'ad-eq-type'; head.textContent = named ? [e.maker, e.model].filter(Boolean).join(' ') : e.type; body.append(head);
      if (e.use) { const u = document.createElement('span'); u.className = 'ad-eq-use'; u.textContent = e.use; body.append(u); }
      li.append(body);
      return li;
    }));
    oldOverflow = document.documentElement.style.overflow; oldPadding = document.body.style.paddingRight;
    const gap = innerWidth - document.documentElement.clientWidth;
    if (gap > 0) document.body.style.paddingRight = `${parseFloat(getComputedStyle(document.body).paddingRight) + gap}px`;
    document.documentElement.style.overflow = 'hidden';
    drawer.showModal(); drawer.querySelector('.ad-scroll').scrollTop = 0;
    requestAnimationFrame(() => { drawer.classList.add('is-open'); });
  }
  function close(after) {
    if (!drawer.open || closing) return;
    closing = true; drawer.classList.remove('is-open');
    const finish = () => {
      drawer.close(); closing = false;
      document.documentElement.style.overflow = oldOverflow; document.body.style.paddingRight = oldPadding;
      if (opener && opener.isConnected) opener.focus({ preventScroll: true });
      if (after) after();
    };
    if (reduced.matches) finish(); else setTimeout(finish, 260);
  }
  document.querySelectorAll('[data-assessment]').forEach((button) => button.addEventListener('click', () => open(button)));
  drawer.querySelector('.ad-close').addEventListener('click', () => close());
  drawer.addEventListener('cancel', (event) => { event.preventDefault(); close(); });
  drawer.addEventListener('keydown', (event) => {
    if (event.key !== 'Tab') return;
    const stops = [...drawer.querySelectorAll('button:not([disabled]), [tabindex="0"]')];
    const first = stops[0], last = stops[stops.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  });
  drawer.addEventListener('click', (event) => {
    if (event.target !== drawer) return;
    const r = drawer.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) close();
  });
  drawer.querySelector('.ad-register').addEventListener('click', () => {
    const trigger = opener;
    close(() => { if (window.YLRegister) window.YLRegister.open(trigger); });
  });
})();
