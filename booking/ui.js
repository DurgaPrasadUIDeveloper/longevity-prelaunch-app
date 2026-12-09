// Shared header, cart sheet and slot picker for the three booking concepts.
(function () {
  const { inr, cart, times, taken, days, label, dayLabel, user } = window.YL;
  const WM = "<svg class=\"wm\" viewBox=\"0 0 10189 720\" role=\"img\" aria-label=\"Yoda Longevity\" fill=\"currentColor\"><path class=\"wm-l\" style=\"--i:0;--s:-1\" d=\"M308 710H416V415.51L704 10H576L363.91 319.09L138 10H0L308 420.02Z\"></path><path class=\"wm-o\" d=\"M1172 720Q1253 720 1321.5 693Q1390 666 1440.5 616.5Q1491 567 1519 501.5Q1532.84 469.11 1539.84 434.16H1539.89Q1621.49 365.93 1691 360Q1621.49 354.07 1539.89 285.84H1539.84Q1532.84 250.89 1519 218.5Q1491 153 1440.5 103.5Q1390 54 1321.5 27Q1253 0 1172 0Q1090 0 1022 27Q954 54 903 103Q852 152 824.5 217.5Q810.76 250.23 803.88 285.84H803.83Q722.38 354.07 653 360Q722.38 365.93 803.83 434.16H803.88Q810.76 469.77 824.5 502.5Q852 568 903 617Q954 666 1022 693Q1090 720 1172 720ZM1172 615Q1114 615 1065.5 596Q1017 577 981 542.5Q945 508 926 461.5Q915.9 436.79 911.17 409.68H911.22Q948.99 363.97 981.16 360Q948.99 356.03 911.22 310.32H911.17Q915.9 283.21 926 258.5Q945 212 981 177.5Q1017 143 1065.5 124Q1114 105 1172 105Q1230 105 1278.5 124Q1327 143 1362.5 177.5Q1398 212 1417.5 258.5Q1427.86 283.21 1432.72 310.32H1432.67Q1394.96 356.03 1362.84 360Q1394.96 363.97 1432.67 409.68H1432.72Q1427.86 436.79 1417.5 461.5Q1398 508 1362.5 542.5Q1327 577 1278.5 596Q1230 615 1172 615Z\"></path><path class=\"wm-l\" style=\"--i:0;--s:1\" d=\"M1734 710H2040Q2123 710 2189 684Q2255 658 2300.5 611Q2346 564 2370 500Q2394 436 2394 360Q2394 285 2370 221.5Q2346 158 2300 110Q2254 62 2188.5 36Q2123 10 2040 10H1734ZM1842 606V114H2035Q2096 114 2142 132Q2188 150 2219 183Q2250 216 2266 261Q2282 306 2282 360Q2282 415 2266 460Q2250 505 2219.5 537.5Q2189 570 2142.5 588Q2096 606 2035 606Z\"></path><path class=\"wm-l\" style=\"--i:1;--s:1\" d=\"M2501 710H2612L2684.69 540H3024.58L3097 710H3214L2917 10H2800ZM2980.27 436H2729.16L2801 268Q2808 250 2817 227.5Q2826 205 2835.5 180Q2845 155 2853.5 131Q2854.58 127.95 2855.54 125.24L2856 126.5Q2865 151 2875 178Q2885 205 2893.5 228.5Q2902 252 2907 264Z\"></path><path class=\"wm-l\" style=\"--i:2;--s:1\" d=\"M3730 710H4222V606H3838V10H3730Z\"></path><path class=\"wm-l\" style=\"--i:3;--s:1\" d=\"M4747 720Q4828 720 4896.5 693Q4965 666 5015.5 616.5Q5066 567 5094 501.5Q5107.84 469.11 5114.84 434.16H5114.89Q5196.49 365.93 5266 360Q5196.49 354.07 5114.89 285.84H5114.84Q5107.84 250.89 5094 218.5Q5066 153 5015.5 103.5Q4965 54 4896.5 27Q4828 0 4747 0Q4665 0 4597 27Q4529 54 4478 103Q4427 152 4399.5 217.5Q4385.76 250.23 4378.88 285.84H4378.83Q4297.38 354.07 4228 360Q4297.38 365.93 4378.83 434.16H4378.88Q4385.76 469.77 4399.5 502.5Q4427 568 4478 617Q4529 666 4597 693Q4665 720 4747 720ZM4747 615Q4689 615 4640.5 596Q4592 577 4556 542.5Q4520 508 4501 461.5Q4490.9 436.79 4486.17 409.68H4486.22Q4523.99 363.97 4556.16 360Q4523.99 356.03 4486.22 310.32H4486.17Q4490.9 283.21 4501 258.5Q4520 212 4556 177.5Q4592 143 4640.5 124Q4689 105 4747 105Q4805 105 4853.5 124Q4902 143 4937.5 177.5Q4973 212 4992.5 258.5Q5002.86 283.21 5007.72 310.32H5007.67Q4969.96 356.03 4937.84 360Q4969.96 363.97 5007.67 409.68H5007.72Q5002.86 436.79 4992.5 461.5Q4973 508 4937.5 542.5Q4902 577 4853.5 596Q4805 615 4747 615Z\"></path><path class=\"wm-l\" style=\"--i:4;--s:1\" d=\"M5309 710H5417V419Q5417 403 5416 383.5Q5415 364 5413.5 340.5Q5412 317 5409 288Q5406 259 5403 223.5Q5400.84 197.97 5398.69 168.05L5867 710H5970V10H5862V240Q5862 280 5862.5 319Q5863 358 5864.5 395.5Q5866 433 5868.5 467.5Q5871 502 5874 533.5Q5875.47 548.98 5877.43 563.39L5410 10H5309Z\"></path><path class=\"wm-l\" style=\"--i:5;--s:1\" d=\"M6540 720Q6617 720 6681.5 698.5Q6746 677 6793.5 637Q6841 597 6868 539.5Q6895 482 6895 409Q6895 402 6894.5 394.5Q6894 387 6893 377.5Q6892 368 6890 355H6544V461H6777Q6778 493 6760.5 521.5Q6743 550 6710.5 571Q6678 592 6635.5 603.5Q6593 615 6546 615Q6490 615 6440 597Q6390 579 6351 545.5Q6312 512 6290 465Q6268 418 6268 360Q6268 306 6289 260.5Q6310 215 6348 181Q6386 147 6436.5 128Q6487 109 6546 109Q6586 109 6624.5 120Q6663 131 6698.5 150.5Q6734 170 6766 198L6836 123Q6809 90 6764.5 63Q6720 36 6664 20Q6608 4 6546 4Q6464 4 6393 31Q6322 58 6268.5 106.5Q6215 155 6185.5 220Q6156 285 6156 360Q6156 441 6186 507.5Q6216 574 6269 621.5Q6322 669 6391.5 694.5Q6461 720 6540 720Z\"></path><path class=\"wm-l\" style=\"--i:6;--s:1\" d=\"M7075 710H7572V606H7183V403H7517V299H7183V114H7572V10H7075Z\"></path><path class=\"wm-l\" style=\"--i:7;--s:1\" d=\"M8004 710H8119L8415 10H8288L8126 433Q8112 468 8099 502.5Q8086 537 8074 569Q8070.72 577.73 8067.7 585.96Q8066.84 583.69 8066 581.5Q8057 558 8046.5 532.5Q8036 507 8025 481.5Q8014 456 8005 432L7830 10H7707Z\"></path><path class=\"wm-l\" style=\"--i:8;--s:1\" d=\"M8573 710H8681V10H8573Z\"></path><path class=\"wm-l\" style=\"--i:9;--s:1\" d=\"M9073 710H9181V114H9411V10H8849V114H9073Z\"></path><path class=\"wm-l\" style=\"--i:10;--s:1\" d=\"M9793 710H9901V415.51L10189 10H10061L9848.91 319.09L9623 10H9485L9793 420.02Z\"></path></svg>";
  const SOCIAL = "<ul class=\"ft-social\" aria-label=\"Follow Yoda Longevity\"><li><a class=\"ft-social-link\" data-social=\"instagram\" href=\"https://www.instagram.com/yodalongevity/\" aria-label=\"Yoda Longevity on Instagram\" target=\"_blank\" rel=\"noopener\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"></rect><circle cx=\"12\" cy=\"12\" r=\"4.2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"></circle><circle cx=\"17.4\" cy=\"6.6\" r=\"1.3\" fill=\"currentColor\"></circle></svg></a></li><li><a class=\"ft-social-link\" data-social=\"facebook\" href=\"https://www.facebook.com/profile.php?id=61596539710185\" aria-label=\"Yoda Longevity on Facebook\" target=\"_blank\" rel=\"noopener\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z\"></path></svg></a></li><li><a class=\"ft-social-link\" data-social=\"linkedin\" href=\"https://www.linkedin.com/company/yodalongevity/\" aria-label=\"Yoda Longevity on LinkedIn\" target=\"_blank\" rel=\"noopener\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zm1.782 13.019H3.555V9h3.564v11.452z\"></path></svg></a></li><li><a class=\"ft-social-link\" data-social=\"youtube\" href=\"https://www.youtube.com/@yodalongevity\" aria-label=\"Yoda Longevity on YouTube\" target=\"_blank\" rel=\"noopener\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z\"></path></svg></a></li><li><a class=\"ft-social-link\" data-social=\"x\" href=\"https://x.com/yodalongevity\" aria-label=\"Yoda Longevity on X\" target=\"_blank\" rel=\"noopener\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z\"></path></svg></a></li></ul>";
  const ICONS = {"expand_more": "M480-361q-8 0-15-2.5t-13-8.5L268-556q-11-11-11-28t11-28q11-11 28-11t28 11l156 156 156-156q11-11 28-11t28 11q11 11 11 28t-11 28L508-372q-6 6-13 8.5t-15 2.5Z", "check_circle": "m424-408-86-86q-11-11-28-11t-28 11q-11 11-11 28t11 28l114 114q12 12 28 12t28-12l226-226q11-11 11-28t-11-28q-11-11-28-11t-28 11L424-408Zm56 328q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Z", "info": "M480-280q17 0 28.5-11.5T520-320v-160q0-17-11.5-28.5T480-520q-17 0-28.5 11.5T440-480v160q0 17 11.5 28.5T480-280Zm0-320q17 0 28.5-11.5T520-640q0-17-11.5-28.5T480-680q-17 0-28.5 11.5T440-640q0 17 11.5 28.5T480-600Zm0 520q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Z", "close": "M480-424 284-228q-11 11-28 11t-28-11q-11-11-11-28t11-28l196-196-196-196q-11-11-11-28t11-28q11-11 28-11t28 11l196 196 196-196q11-11 28-11t28 11q11 11 11 28t-11 28L536-480l196 196q11 11 11 28t-11 28q-11 11-28 11t-28-11L480-424Z", "shopping_bag": "M240-80q-33 0-56.5-23.5T160-160v-480q0-33 23.5-56.5T240-720h80q0-66 47-113t113-47q66 0 113 47t47 113h80q33 0 56.5 23.5T800-640v480q0 33-23.5 56.5T720-80H240Zm0-80h480v-480h-80v80q0 17-11.5 28.5T600-520q-17 0-28.5-11.5T560-560v-80H400v80q0 17-11.5 28.5T360-520q-17 0-28.5-11.5T320-560v-80h-80v480Zm160-560h160q0-33-23.5-56.5T480-800q-33 0-56.5 23.5T400-720ZM240-160v-480 480Z", "arrow_forward": "M647-440H200q-17 0-28.5-11.5T160-480q0-17 11.5-28.5T200-520h447L451-716q-12-12-11.5-28t12.5-28q12-11 28-11.5t28 11.5l264 264q6 6 8.5 13t2.5 15q0 8-2.5 15t-8.5 13L508-188q-11 11-27.5 11T452-188q-12-12-12-28.5t12-28.5l195-195Z", "check": "m382-354 339-339q12-12 28-12t28 12q12 12 12 28.5T777-636L410-268q-12 12-28 12t-28-12L182-440q-12-12-11.5-28.5T183-497q12-12 28.5-12t28.5 12l142 143Z", "add": "M440-440H240q-17 0-28.5-11.5T200-480q0-17 11.5-28.5T240-520h200v-200q0-17 11.5-28.5T480-760q17 0 28.5 11.5T520-720v200h200q17 0 28.5 11.5T760-480q0 17-11.5 28.5T720-440H520v200q0 17-11.5 28.5T480-200q-17 0-28.5-11.5T440-240v-200Z", "remove": "M240-440q-17 0-28.5-11.5T200-480q0-17 11.5-28.5T240-520h480q17 0 28.5 11.5T760-480q0 17-11.5 28.5T720-440H240Z"};
  const ic = (n) => `<svg class="ic" viewBox="0 -960 960 960" aria-hidden="true"><path d="${ICONS[n]}"/></svg>`;
  const h = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };

  window.YLUI = {
    ic,
    WM, // review 34: the account home draws the member card with the wordmark
    // the Longevity mark: the O of the wordmark (review 24 sign-in page draws it large)
    markO: (WM.match(/class="wm-o" d="([^"]+)"/) || [])[1] || '',
    // Remember who a Horizon for Men / Women was picked for, so next time it fills in by itself (no gender question).
    noteSex(it, pid) { const sx = YLUI.sexFor(it); if (!sx || !pid) return; const f = YLUI.fam();
      if (pid === 'me') { if (!f.meSex) f.meSex = sx; } else { const p = f.list.find((x) => x.id === pid); if (p && !p.sex) p.sex = sx; } YLUI.famSet(f); },
    // 8 Dec (Shali): gender is required for every family member. Horizon for Men / Women set it by default and must match it.
    sexFor(it) { return (it && it.type === 'horizon' && { men: 'm', women: 'f' }[it.id]) || ''; },
    sexLabel(s) { return { m: 'Male', f: 'Female' }[s] || ''; },
    sexBad(it, p) { const s = YLUI.sexFor(it); return s && p && p.sex && p.sex !== s ? `${it.name} is for ${s === 'm' ? 'men' : 'women'}` : ''; },
    sexField(id, cur, compact) { return `<fieldset class="sx${compact ? ' sx-c' : ''}"><legend>Gender</legend><div class="sx-o">${['m', 'f'].map((s) => `<label><input type="radio" name="${id}" value="${s}" ${cur === s ? 'checked' : ''}><span>${YLUI.sexLabel(s)}</span></label>`).join('')}</div></fieldset>`; },
    // "Add to your visit" buttons show "Added" while that item is in the visit (data-in="type:id").
    markAdded() {
      document.querySelectorAll('[data-in]').forEach((b) => {
        const [type, id] = b.dataset.in.split(':'), n = cart.items.filter((i) => (i.type === type || (type === 'session' && i.type === 'series')) && i.id === id).length;
        if (b.dataset.lbl == null) b.dataset.lbl = b.innerHTML;
        b.classList.toggle('added', n > 0);
        b.innerHTML = n ? `${ic('check')}Added${n > 1 ? ' · ' + n : ''}` : b.dataset.lbl;
        if (n) b.setAttribute('aria-label', `Added to your visit${n > 1 ? ', ' + n + ' guests' : ''}. Open your visit`); else b.removeAttribute('aria-label');
      });
    },
    // ---------- Family: who each item is for (Chaitanya's prototype, 7 Dec call) ----------
    // People = you + family members saved with the account on this device. Each item carries pid ('me' or a member id) and guest (the name).
    fam() { try { return JSON.parse(localStorage.getItem('yl-family-v1')) || { dob: '', list: [] }; } catch (e) { return { dob: '', list: [] }; } },
    famSet(f) { localStorage.setItem('yl-family-v1', JSON.stringify(f)); },
    people() { const u = user.get() || {}, f = YLUI.fam(); return [{ id: 'me', name: u.name || 'You', dob: f.dob || '', sex: f.meSex || '', me: true }, ...f.list]; },
    person(pid) { return YLUI.people().find((p) => p.id === pid) || null; },
    // Saved home collection addresses (8 Dec). u.addr stays the default one, so checkout reads and edits it as before.
    addrs() {
      const u = user.get() || {}, a = u.addr || {}, has = a.flat || a.area || a.pin;
      const list = Array.isArray(u.addrs) ? u.addrs.map((x) => Object.assign({}, x)) : has ? [{ id: 'a1', label: 'Home' }] : [];
      const d = list.find((x) => x.id === u.addrDef) || list[0];
      if (d && has) Object.assign(d, { flat: a.flat || '', area: a.area || '', pin: a.pin || '' }, a.lat ? { lat: a.lat, lng: a.lng } : {});
      return { list, def: d ? d.id : null };
    },
    addrsSet(list, def) { const d = list.find((x) => x.id === def) || list[0]; user.set(Object.assign({}, user.get(), { addrs: list, addrDef: d ? d.id : null, addr: d ? Object.assign({ flat: d.flat, area: d.area, pin: d.pin }, d.lat ? { lat: d.lat, lng: d.lng } : {}) : {} })); },
    ageOn(dob, day) { const b = new Date(dob + 'T00:00:00'), d = day ? new Date(day + 'T00:00:00') : new Date(); let a = d.getFullYear() - b.getFullYear(); if (d.getMonth() < b.getMonth() || (d.getMonth() === b.getMonth() && d.getDate() < b.getDate())) a--; return a; },
    // 8 Dec call: the fasting sample can be collected on the Horizon day or an earlier day (it.colDay), never later. Called after a Horizon moves.
    colFix(it) { if (it.colDay && it.colDay >= it.day) { if (it.colDay > it.day) delete it.col; delete it.colDay; } if (it.col != null && !it.colDay && it.col + 30 > 480 + it.m) delete it.col; if (it.m !== 0 && it.fast === 'lounge') delete it.fast; },
    forable(it) { return !['card', 'request'].includes(it.type); },
    rule(it) { if (it.type === 'horizon') return it.id === 'children' ? [7, 17, `${it.name} is for ages 7 to 17`] : [18, 200, `${it.name} is for adults, 18 and over`]; if (['session', 'series', 'package'].includes(it.type)) return [18, 200, `${it.name.split(' · ')[0]} is for adults, 18 and over`]; return null; },
    ineligible(it, p) { const r = YLUI.rule(it), a = r && p && p.dob ? YLUI.ageOn(p.dob, it.day) : null; return (a != null && (a < r[0] || a > r[1]) ? r[2] : '') || YLUI.sexBad(it, p); },
    // Can this person have this item? Age rule on the visit day (or today); you without a date of birth count as an adult.
    fits(it, p) { if (YLUI.sexBad(it, p)) return false; const r = YLUI.rule(it); if (!r || !p) return true; if (!p.dob) return p.me ? r[0] >= 18 : true; const a = YLUI.ageOn(p.dob, it.day); return a >= r[0] && a <= r[1]; },
    // Fill in who each item is for, so most families never have to choose (7 Dec, user: fewer clicks):
    // a Horizon goes to the only person of the right age who has no Horizon yet (Men/Women start with you); sessions and tests start with you.
    normFor() {
      const P = YLUI.people(), used = new Set();
      cart.items.forEach((it) => { if (it.pid && !YLUI.person(it.pid)) it.pid = null; if (it.type === 'horizon' && it.pid) used.add(it.pid); });
      cart.items.forEach((it) => {
        if (!YLUI.forable(it)) return;
        if (it.type === 'horizon' && !it.pid) {
          // Men / Women: you by default; a family member only when we know they fit (picked for this Horizon before). Children: by age.
          const sx = { men: 'm', women: 'f' }[it.id], F0 = YLUI.fam();
          const c = P.filter((p) => !used.has(p.id) && YLUI.fits(it, p) && (it.id === 'children' ? !p.me : p.me ? (!F0.meSex || F0.meSex === sx) : p.sex === sx));
          const pick = c.find((p) => p.me) || (c.length === 1 ? c[0] : null);
          it.pid = pick ? pick.id : null; if (pick) used.add(pick.id);
        } else if (it.pid === undefined) it.pid = 'me';
        const p = YLUI.person(it.pid); it.guest = p ? (p.me ? ((user.get() || {}).name || '') : p.name) : '';
      });
    },
    forRow(it, i) {
      const P = YLUI.people(), e = (s) => String(s).replace(/[<>&"]/g, '');
      const bad = it.pid ? YLUI.ineligible(it, YLUI.person(it.pid)) : '';
      return `<div class="bf"><label class="bf-l"><span>Book for</span><select data-bf="${i}" aria-label="Book ${e(it.name)} for">${it.pid ? '' : '<option value="" selected disabled>Choose a guest</option>'}${P.map((p) => `<option value="${p.id}" ${it.pid === p.id ? 'selected' : ''}${(() => { const sub = [YLUI.sexLabel(p.sex), !p.me && p.dob ? YLUI.ageOn(p.dob) + ' years' : ''].filter(Boolean).join(' · '); return sub ? ` data-sub="${sub}"` : ''; })()}>${e(p.name)}${p.me && !/^you$/i.test(p.name) ? ' (you)' : ''}</option>`).join('')}<option value="__add">+ Add a family member</option></select></label>${it.type === 'horizon' && it.id === 'children' ? '<p class="bf-n">For children aged 7 to 17, attending with a parent or guardian.</p>' : ''}${bad ? `<p class="bf-e">${bad}. Choose an eligible guest.</p>` : ''}</div>`;
    },
    bindFor(box, after) {
      box.querySelectorAll('[data-bf]').forEach((s) => s.onchange = () => {
        const it = cart.items[+s.dataset.bf];
        if (s.value === '__add') { s.value = it.pid || ''; YLUI.addFamily({ it, onSaved: (p) => { it.pid = p.id; YLUI.normFor(); cart.emit(); after && after(); } }); return; }
        it.pid = s.value; YLUI.noteSex(it, it.pid); YLUI.normFor(); cart.emit(); after && after();
      });
      box.querySelectorAll('[data-dup]').forEach((b) => b.onclick = () => {
        const i = +b.dataset.dup, c = JSON.parse(JSON.stringify(cart.items[i]));
        ['day', 'm', 'place', 'col', 'addr', 'screen', 'guest', 'more'].forEach((k) => delete c[k]); c.pid = null;
        if (c.visits) c.visits.forEach((v) => { delete v.day; delete v.m; delete v.when; delete v.screen; });
        if (c.type === 'session' || c.type === 'horizon') { c.day = null; c.m = null; c.when = c.type === 'horizon' ? 'Date and arrival time chosen at checkout' : 'Time chosen at checkout'; }
        cart.items.splice(i + 1, 0, c); YLUI.normFor(); cart.emit(); after && after();
        YLUI.toast(`${c.name} added for another guest. Choose who it is for.`);
      });
    },
    // Add a family member (name, date of birth, and a parent or guardian for under-18s). Checks the age against the item it was opened from.
    addFamily({ it, onSaved, edit } = {}) {
      const u = user.get() || {}, today = new Date().toISOString().slice(0, 10);
      const d = h(`<div class="fam-ov" role="dialog" aria-modal="true" aria-labelledby="fam-h"><div class="fam-dlg"><button type="button" class="x" aria-label="Close">${ic('close')}</button>
        <h2 id="fam-h">${edit ? 'Edit family member' : 'Add a family member'}</h2><p class="meta">Their gender and date of birth help us show the right Horizon and services for them.</p>
        <div class="fld"><label for="fm-n">Full name</label><input id="fm-n" autocomplete="off" value="${edit ? String(edit.name).replace(/"/g, '') : ''}"></div>
        ${YLUI.sexField('fm-sx', edit ? edit.sex : YLUI.sexFor(it))}
        <div class="fld"><label for="fm-d">Date of birth</label><input id="fm-d" type="date" max="${today}" value="${edit ? edit.dob || '' : ''}"></div>
        <div class="fld fm-mob"><label for="fm-m">Their mobile number <span class="opt">optional</span></label><div class="ph"><span>+91</span><input id="fm-m" inputmode="numeric" maxlength="10" autocomplete="off" placeholder="10-digit mobile number" value="${edit ? edit.mobile || '' : ''}"></div>
          <small class="meta">With their own number they can sign in to see their bookings and reports here, in Mr Yoda and in My Health. Leave it empty for children; you can add it later.</small></div>
        <div class="fld" id="fm-gw" hidden><label for="fm-g">Parent or guardian's name</label><input id="fm-g" value="${String((edit ? edit.guardian : '') || u.name || '').replace(/"/g, '')}"><small class="meta">A parent or guardian comes with anyone under 18.</small></div>
        <p class="bf-e" id="fm-e" hidden></p><button type="button" class="btn" id="fm-s">${edit ? 'Save changes' : 'Save family member'}</button></div></div>`);
      document.body.append(d); document.body.classList.add('fopen');
      const q = (s) => d.querySelector(s), close = () => { d.remove(); document.body.classList.remove('fopen'); removeEventListener('keydown', esc); };
      const esc = (e) => { if (e.key === 'Escape') close(); }; addEventListener('keydown', esc);
      const minor = () => q('#fm-d').value && YLUI.ageOn(q('#fm-d').value) < 18;
      const err = (t) => { q('#fm-e').hidden = !t; q('#fm-e').textContent = t || ''; };
      q('#fm-d').oninput = q('#fm-d').onchange = () => { q('#fm-gw').hidden = !minor(); const bad = it && q('#fm-d').value ? YLUI.ineligible(it, { dob: q('#fm-d').value }) : ''; err(bad ? `${bad}. Choose an eligible guest.` : ''); };
      q('#fm-gw').hidden = !minor();
      const sx = () => (q('input[name="fm-sx"]:checked') || {}).value || '';
      d.querySelectorAll('input[name="fm-sx"]').forEach((r) => r.onchange = () => { const bad = it ? YLUI.sexBad(it, { sex: sx() }) : ''; err(bad ? `${bad}. Check the gender.` : ''); });
      q('.x').onclick = close; d.onclick = (e) => { if (e.target === d) close(); };
      q('#fm-s').onclick = () => {
        const name = q('#fm-n').value.trim(), dob = q('#fm-d').value, g = q('#fm-g').value.trim();
        if (!name) return err('Add their full name.'); if (!sx()) return err('Choose their gender.'); if (!dob) return err('Add their date of birth.'); if (dob > today) return err('The date of birth is in the future.');
        if (minor() && !g) return err("Add the parent or guardian's name.");
        const mob = q('#fm-m').value.replace(/\D/g, '');
        if (mob && !/^[6-9]\d{9}$/.test(mob)) return err('Check their mobile number: 10 digits, starting with 6, 7, 8 or 9.');
        if (mob && mob === u.mobile) return err('That is your own number. Add theirs, or leave it empty.');
        if (mob && YLUI.fam().list.some((x) => x.mobile === mob && (!edit || x.id !== edit.id))) return err('Another family member has this number.');
        const sb = it ? YLUI.sexBad(it, { sex: sx() }) : ''; if (sb) return err(`${sb}. Check the gender.`);
        const bad = it ? YLUI.ineligible(it, { dob }) : ''; if (bad) return err(`${bad}. Choose an eligible guest.`);
        const f = YLUI.fam(), was = edit && f.list.find((x) => x.id === edit.id), p = Object.assign(was || { id: 'f' + Date.now().toString(36) }, { name, sex: sx(), dob, mobile: mob, guardian: minor() ? g : '' }); if (!was) f.list.push(p); YLUI.famSet(f);
        close(); onSaved && onSaved(p); YLUI.toast(was ? `${name}'s details are saved.` : `${name} saved to your family.`, !it);
      };
      setTimeout(() => q('#fm-n').focus(), 30);
    },

    // Header, menu panel and footer copied from the pre-launch home page (3 Dec, "match home").
    header(active) {
      const me = user.get();
      const acct = me ? 'Account' : 'Sign in';
      const nav = [['assessment', '/booking/#horizon', 'Assessment'], ['longevity', '/booking/#sessions', 'Longevity'], ['account', '/booking/account.html', acct]];
      const glyph = '<span class="menu-glyph" aria-hidden="true"><span></span><span></span></span>';
      const el = h(`<header class="hdr">
        <a class="hdr-cta" href="/booking/#horizon">Book your Horizon</a>
        <button class="menu-btn m-only" type="button" aria-label="Open menu" data-menu>${glyph}</button>
        <a class="hdr-logo" href="/" aria-label="Yoda Longevity, home">${WM}</a>
        <div class="hdr-r">
          <nav class="hdr-nav" aria-label="Sections">${nav.map(([k, u, t]) => `<a href="${u}" class="${active === k ? 'on' : ''}">${t}</a>`).join('')}<a href="#" data-cart>Your visit <span class="visit-n" hidden>0</span></a></nav>
          <button class="bag-btn" type="button" aria-label="Your visit" data-cart>${ic('shopping_bag')}<b hidden>0</b></button>
          <button class="menu-btn d-only" type="button" aria-label="Open menu" data-menu>${glyph}</button>
        </div></header>`);
      document.body.prepend(el);
      const menu = h(`<div class="mnav" role="dialog" aria-modal="true" aria-label="Site navigation"><div class="mnav-top"><a class="hdr-logo" href="/" aria-label="Yoda Longevity, home">${WM}</a><button class="menu-btn" type="button" aria-label="Close menu" data-menu-close>${ic('close')}</button></div>
        <nav class="mnav-links"><a href="/booking/#horizon">Assessment</a><a href="/booking/#sessions">Longevity</a><a href="/#visit">How your visit works</a><a href="/#myhealth">My Health</a><a href="/#about">About</a><a href="/#faq">Questions</a></nav>
        <div class="mnav-sub"><a href="#" data-cart>Your visit <span class="visit-n" hidden>0</span></a><a href="/booking/account.html">${acct}</a></div>
        <div class="mnav-foot"><a class="btn" href="/booking/#horizon">Book your Horizon</a><span>Inorbit Mall Road, Madhapur, Hyderabad</span></div></div>`);
      document.body.append(menu);
      document.querySelectorAll('[data-menu]').forEach((b) => b.onclick = () => { menu.classList.add('open'); menu.querySelector('[data-menu-close]').focus(); });
      menu.querySelector('[data-menu-close]').onclick = () => menu.classList.remove('open');
      new MutationObserver(() => { if (!menu.classList.contains('open') && menu.contains(document.activeElement)) { const b = [...document.querySelectorAll('[data-menu]')].find((x) => x.offsetParent); if (b) b.focus({ preventScroll: true }); } }).observe(menu, { attributes: true, attributeFilter: ['class'] });
      cart.on((c) => { document.querySelectorAll('.visit-n, .bag-btn b').forEach((n) => { n.textContent = c.items.length; n.hidden = !c.items.length; }); });
      document.querySelectorAll('[data-cart]').forEach((b) => b.addEventListener('click', (e) => { e.preventDefault(); menu.classList.remove('open'); YLUI.openCart(); }));
      YLUI.footer();
    },
    footer() {
      document.body.append(h(`<footer class="ft"><div class="ft-main">
        <div class="ft-brand"><img class="ft-wm" src="/yesterday/assets/brand/YODA-Longevity-Wordmark-void.svg" alt="Yoda Longevity" width="220" height="16"><p class="ft-tagline">A place where time and ageing slow down.</p><p class="ft-group">Part of Yoda Diagnostics.</p></div>
        <div class="ft-cols">
          <nav class="ft-col ft-nav" aria-label="Explore"><h2 class="ft-ch">Explore</h2><a href="/booking/#horizon">Assessment</a><a href="/#myhealth">My Health</a><a href="/booking/#sessions">Longevity</a><a href="/#about">About</a><a href="/#visit">How your visit works</a><a href="/#faq">Questions</a></nav>
          <div class="ft-col ft-contact"><h2 class="ft-ch">Visit Yoda</h2><address>Inorbit Mall Road,<br>Madhapur, Hyderabad 500081</address><a href="mailto:info@yodalongevity.com">info@yodalongevity.com</a><a href="tel:+919135353535">+91 9135 353 535</a></div>
          <div class="ft-col ft-follow"><h2 class="ft-ch">Follow us</h2>${SOCIAL}</div>
        </div></div>
        <div class="ft-bottom"><p class="ft-copy">© 2026 Yoda Longevity · Prices in Indian rupees. GST may&nbsp;apply.</p><nav class="ft-policy" aria-label="Legal"><a href="/privacy-policy.html">Privacy policy</a><a href="/terms-of-use.html">Terms of use</a></nav></div></footer>`));
    },
    sheet() {
      if (document.querySelector('.sheet')) return;
      document.body.append(h(`<div class="sheet-bg" data-close></div>`));
      const s = h(`<aside class="sheet" role="dialog" aria-modal="true" aria-label="Your visit"><div class="sheet-h"><h2 class="sheet-t">Your visit</h2><button class="x" data-close aria-label="Close">${ic('close')}</button></div><div class="sheet-b"></div><div class="sheet-f"></div></aside>`);
      document.body.append(s);
      document.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => { YLUI.endEdit(); document.body.classList.remove('open'); }));
      cart.on(() => { if (document.body.classList.contains('open')) YLUI.drawCart(); });
    },
    line(it) {
      if (it.type === 'request') return '<span class="meta">No charge now</span>';
      const p = cart.priceOf(it);
      return `${inr(p)}${p !== it.price ? `<s class="was">${inr(it.price)}</s>` : ''}`;
    },
    // Visit list grouped by day and sorted by time (cart QC 3 Dec, user picked day groups). Used by the cart and the checkout summary.
    // Each timed line can be changed in place; Remove offers Undo; notes sit on the line they are about.
    cartList(box, opts = {}) {
      const { dayLabel, label, byId, firstKey, gone } = window.YL;
      YLUI.normFor();
      const all = cart.items.map((it, i) => ({ it, i }));
      const H = all.filter((x) => x.it.type === 'horizon' && x.it.day);
      const byDay = {};
      all.filter((x) => (x.it.type === 'session' || x.it.type === 'series' || x.it.type === 'horizon') && x.it.day).forEach((x) => (byDay[x.it.day] = byDay[x.it.day] || []).push(x));
      Object.values(byDay).forEach((g) => g.sort((a, b) => a.it.m - b.it.m));
      // Add-on tests follow their Horizon (the one for the same guest, else the first).
      const loose = [];
      all.filter((x) => x.it.type === 'addon').forEach((x) => {
        const h = H.find((y) => x.it.guest && y.it.guest === x.it.guest) || H.slice().sort((a, b) => (a.it.day + a.it.m).localeCompare(b.it.day + b.it.m))[0];
        if (!h) { loose.push(x); return; }
        const g = byDay[h.it.day]; let k = g.indexOf(h) + 1; while (g[k] && g[k].it.type === 'addon') k++; g.splice(k, 0, x);
      });
      const groups = Object.keys(byDay).sort().map((d) => [dayLabel(d), byDay[d]]);
      if (loose.length) groups.push(['Tests', loose]);
      const pk = all.filter((x) => x.it.type === 'package' || ((x.it.type === 'session' || x.it.type === 'horizon') && !x.it.day)); if (pk.length) groups.push(['Date and time chosen at checkout', pk]);
      const cd = all.filter((x) => x.it.type === 'card'); if (cd.length) groups.push(['Membership', cd]);
      const rq = all.filter((x) => x.it.type === 'request'); if (rq.length) groups.push(['Requests · we call you', rq]);
      const slots = cart.slots();
      const forTxt = (it) => (opts.withFor && it.guest && it.type !== 'card' ? `<small class="ci-for">For <span>${String(it.guest).replace(/[<>&"]/g, '')}</span></small>` : '');
      const sub = (it) => it.type === 'session' ? (it.day ? `${label(it.m)}` : '') : it.type === 'series' ? `${label(it.m)} · first of ${it.n} · valid ${it.valid}` : it.type === 'horizon' ? (it.day ? `${window.YL.hzWin(it.m)}${it.place ? ' · place ' + it.place : ''}${it.meal ? ' · ' + window.YL.mealTxt(it.m) : ''}${it.col != null ? ` · home collection ${((Math.floor(it.col / 60) + 11) % 12) + 1}:${String(it.col % 60).padStart(2, '0')} AM` : ''}` : '') : it.type === 'addon' ? (it.labWin != null && it.when ? it.when : 'Home collection · window chosen at checkout') : it.when || '';
      const note = (it) => {
        if (it.day && (it.day < firstKey() || gone(it.day, it.m))) return 'This time has passed. Choose a new time.';
        if (cart.notCovered(it)) { const c = cart.cardInfo(); return `Full price: your ${c.name} covers ${c.people === 1 ? 'one person' : c.people + ' people'}.`; }
        if (it.day != null && it.m != null) {
          // 7 Dec: only a real clash for the same guest (or one not yet chosen). Different people at the same time is normal for a family;
          // a session in the guest's own Horizon from 90 minutes after arrival is allowed (Chaitanya, 7 Dec call).
          const same = (x) => !it.pid || !x.pid || x.pid === it.pid, okHz = (x) => x.type === 'horizon' && it.type !== 'horizon' && it.m >= x.m + 90;
          const o = slots.find((x) => x !== it && same(x) && !okHz(x) && x.day === it.day && it.m < x.m + x.dur && x.m < it.m + it.dur && (x.m < it.m || (x.m === it.m && cart.items.indexOf(x) < cart.items.indexOf(it))));
          if (o && it.pid && o.pid) return `Same time as ${o.name}${it.guest ? ' for ' + String(it.guest).replace(/[<>&"]/g, '') : ''}. Change one of the times.`;
          if (o) return `Same time as ${o.name}. Fine for another guest, ${opts.withFor ? 'choose who in step 2' : 'you choose who at checkout'}.`;
        }
        return '';
      };
      const u = YLUI._undo;
      box.innerHTML = (u ? `<div class="undo"><span>${u.it.name} removed.</span><button type="button" class="rm" data-undo>Undo</button></div>` : '') +
        groups.map(([h, g]) => `<div class="cg"><h4>${h}</h4>${g.map(({ it, i }) => { const n = note(it), chg = ((it.type === 'session' || it.type === 'horizon') && it.day && !opts.withFor) || it.type === 'series';
          if (opts.withFor) { const tm = it.type === 'horizon' ? (it.day ? window.YL.hzWin(it.m) : 'Time at checkout') : (it.type === 'session' || it.type === 'series') ? (it.day ? label(it.m) : 'Time at checkout') : sub(it);
            return `<div class="ci ci-s"><div><span class="ci-n">${it.name}</span><small>${[tm, it.guest && it.type !== 'card' ? String(it.guest).replace(/[<>&"]/g, '') : ''].filter(Boolean).join(' · ')}</small></div><div class="cp">${YLUI.line(it)}<button type="button" class="ci-x" data-rm="${i}" aria-label="Remove ${it.name}">${YLUI.ic('close')}</button></div>${n ? `<p class="ci-note">${YLUI.ic('info')}<span>${n}</span></p>` : ''}</div>`; }
          const st = sub(it), fa = !opts.withFor && YLUI.forable(it);
          return `<div class="ci"><div><span class="ci-n">${it.name}</span>${st ? `<small>${st}</small>` : ''}${forTxt(it)}</div><div class="cp">${YLUI.line(it)}</div>${fa ? YLUI.forRow(it, i) : ''}${n ? `<p class="ci-note">${YLUI.ic('info')}<span>${n}</span></p>` : ''}<span class="ci-a">${fa ? `<button type="button" class="bf-dup" data-dup="${i}">${YLUI.ic('add')}Add for another guest</button>` : ''}<span class="ci-ar">${chg ? `<button type="button" class="rm" data-chg="${i}">${YLUI._edit && YLUI._edit.i === i ? 'Keep this time' : 'Change'}</button>` : ''}<button type="button" class="rm" data-rm="${i}">Remove</button></span></span></div>${YLUI._edit && YLUI._edit.i === i ? '<div class="ci-pick"></div>' : ''}`; }).join('')}</div>`).join('');
      const redraw = () => YLUI.cartList(box, opts);
      if (!opts.withFor) YLUI.bindFor(box);
      box.querySelectorAll('[data-rm]').forEach((b) => b.onclick = () => { YLUI.endEdit(); const i = +b.dataset.rm; YLUI._undo = { it: cart.items[i], i }; cart.remove(i); });
      const ub = box.querySelector('[data-undo]'); if (ub) ub.onclick = () => { YLUI.endEdit(); const { it, i } = YLUI._undo; YLUI._undo = null; cart.items.splice(Math.min(i, cart.items.length), 0, it); cart.emit(); };
      box.querySelectorAll('[data-chg]').forEach((b) => b.onclick = () => {
        const i = +b.dataset.chg, open = YLUI._edit && YLUI._edit.i === i; YLUI.endEdit();
        if (!open) YLUI._edit = { i };
        redraw();
      });
      const pm = box.querySelector('.ci-pick');
      if (pm) {
        const e = YLUI._edit, it = cart.items[e.i];
        const done = (day, m) => { Object.assign(it, { day, m, when: it.type === 'horizon' ? `${dayLabel(day)}, ${window.YL.hzWin(m)} · place ${it.place}${it.meal ? ' · ' + window.YL.mealTxt(m) : ''}` : it.type === 'series' ? `First session ${dayLabel(day)}, ${label(m)} · ${it.n - 1} more to book within ${it.valid}` : `${dayLabel(day)}, ${label(m)}` }); YLUI._edit = null; cart.emit(); };
        const t = it.type === 'horizon' ? { id: 'horizon', name: it.name, min: window.YL.HZ_MIN, fee: it.price } : byId(it.id);
        if (it.type === 'horizon') YLUI.hzPicker({ it, mount: pm, others: cart.items.filter((x) => x !== it && x.type === 'horizon'), onPick: (day, m, place) => { it.place = place; done(day, m); YLUI.colFix(it); } });
        else YLUI.picker({ therapy: t, mount: pm, cta: 'Use this time', day: it.day, self: it, onPick: done });
        requestAnimationFrame(() => pm.scrollIntoView({ behavior: 'smooth', block: 'nearest' }));
      }
    },
    endEdit() { YLUI._edit = null; },
    drawCart() {
      const b = document.querySelector('.sheet-b'), f = document.querySelector('.sheet-f');
      if (!cart.items.length && !YLUI._undo) {
        b.innerHTML = '<div class="ci-empty"><p>Your visit is empty.</p><p class="meta">Book a Horizon assessment or a single session to start.</p><a class="btn" href="/booking/#horizon">Book your Horizon</a><a class="btn ghost" href="/booking/#sessions">Book a session</a></div>';
        f.innerHTML = ''; f.hidden = true; return;
      }
      f.hidden = false;
      YLUI.cartList(b);
      const iss = cart.issues(), sv = cart.saved(), card = (cart.items.find((i) => i.type === 'card') || window.YL.memberCard() || {}).name;
      const ok = cart.items.length && !iss.length;
      f.innerHTML = `${iss.length ? '<p class="issue">Check the notes above to continue.</p>' : ''}
        ${sv ? `<div class="tot meta"><span>Member price with your ${card}</span><span>− ${inr(sv)}</span></div>` : ''}
        <div class="tot"><span>Total</span><span class="price">${inr(cart.total())}</span></div><p class="gst">GST may apply and is added at payment.</p>
        ${ok ? '<a class="btn" style="width:100%" href="/booking/checkout.html">Check out</a>' : '<button class="btn" style="width:100%" type="button" disabled>Check out</button>'}
        <p class="note meta" style="margin:12px 0 0">You sign in with your mobile number and a one‑time code.</p>`;
    },
    openCart() { const tt = document.querySelector('.toast'); if (tt) tt.classList.remove('show'); YLUI._undo = null; YLUI.endEdit(); YLUI.sheet(); YLUI.drawCart(); document.body.classList.add('open'); document.querySelector('.sheet .x').focus(); },
    toast(msg, plain) {
      let t = document.querySelector('.toast');
      if (!t) { t = h(`<div class="toast" role="status"><span></span><button type="button">View your visit</button></div>`); document.body.append(t); t.querySelector('button').onclick = () => { t.classList.remove('show'); YLUI.openCart(); }; }
      const co = /\/checkout\.html$/.test(location.pathname); t.classList.toggle('toast-top', co); // review 40: top of the screen at checkout
      t.querySelector('span').textContent = msg; t.querySelector('button').hidden = plain || co || document.body.classList.contains('open'); t.classList.add('show');
      clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 3600);
    },
    // Sign in with mobile number + one‑time code (stand-in: any 6 digits until the OTP service is connected).
    // 8 Dec review 27: the sign-in design shared by the account page and checkout step 1: the form with its step line (01 / 02)
    // on the left, the Longevity mark on a dot-grid panel on the right (account page only; checkout, cls 'sgn-co', has no mark panel: Shali, 8 Dec). head = optional heading HTML above the step line.
    signBlock(mount, onDone, head = '', cls = '') {
      mount.innerHTML = `<div class="sgn ${cls}"><section class="sgn-form"><div class="sgn-in">${head}
          <div class="sgn-step" aria-hidden="true"><span class="sgn-bar"><i></i></span><span class="sgn-ct"><b data-sgn-n>01</b> / 02</span></div>
          <div data-si></div></div></section>
        ${cls.includes('sgn-co') ? '' : `<aside class="sgn-art" aria-hidden="true"><div class="sgn-sc"><svg class="sgn-sv" viewBox="-290 -200 580 400"><path class="sc-ring" transform="translate(-586 -180) scale(.5)" d="${YLUI.markO}"/></svg></div></aside>`}</div>`;
      const S = mount.querySelector('.sgn');
      S.addEventListener('yl-si', (e) => { const d = e.detail; if (d.t === 'step') { S.querySelector('[data-sgn-n]').textContent = '0' + d.n; S.classList.toggle('s2', d.n === 2); } if (d.t === 'ok') S.classList.add('ok'); });
      YLUI.signIn(S.querySelector('[data-si]'), onDone);
    },
    signIn(mount, onDone) {
      const el = h(`<div class="si"><div data-a><div class="fld"><label for="si-mob">Mobile number</label><div class="ph"><span>+91</span><input id="si-mob" inputmode="numeric" maxlength="10" placeholder="10-digit mobile number" autocomplete="tel-national"></div></div>
        <p class="err" data-e1>Enter a 10-digit mobile number.</p><p class="meta si-n">${ic('info')}<span><b>Already a Mr Yoda member?</b> Use the same mobile number for a better My Health experience: your tests, orders and reports stay together.</span></p><button class="btn" data-send>Send code</button></div>
        <div data-b hidden><div class="fld"><label for="si-otp">Code sent to <span data-show></span></label><input id="si-otp" inputmode="numeric" maxlength="6" placeholder="6-digit code" autocomplete="one-time-code"></div>
        <p class="err" data-e2>Enter the 6-digit code.</p><button class="btn" data-verify>Continue</button><button class="linkbtn" data-chg>Change number</button></div></div>`);
      const q = (k) => el.querySelector(k);
      // review 24: the sign-in page's character listens to these (step 1/2, a wrong entry, signed in)
      const say = (t, n) => el.dispatchEvent(new CustomEvent('yl-si', { bubbles: true, detail: { t, n } }));
      // Enter sends the number / the code
      el.addEventListener('keydown', (e) => { if (e.key !== 'Enter') return; if (e.target.id === 'si-mob') q('[data-send]').click(); else if (e.target.id === 'si-otp') q('[data-verify]').click(); });
      let mob = '';
      q('[data-send]').onclick = () => { mob = q('#si-mob').value.replace(/\D/g, ''); const ok = mob.length === 10; q('[data-e1]').style.display = ok ? 'none' : 'block'; if (!ok) { say('err'); return; } q('[data-show]').textContent = '+91 ' + mob; q('[data-a]').hidden = true; q('[data-b]').hidden = false; q('#si-otp').focus(); say('step', 2); };
      q('[data-chg]').onclick = () => { q('[data-a]').hidden = false; q('[data-b]').hidden = true; say('step', 1); q('#si-mob').focus(); };
      q('[data-verify]').onclick = () => { const ok = q('#si-otp').value.replace(/\D/g, '').length === 6; q('[data-e2]').style.display = ok ? 'none' : 'block'; if (!ok) { say('err'); return; } say('ok'); const u = Object.assign({}, user.get(), { mobile: mob }); user.set(u); document.querySelectorAll('a[href="/booking/account.html"]').forEach((a) => { if (/sign in/i.test(a.textContent)) a.textContent = 'Account'; }); onDone(u); };
      mount.innerHTML = ''; mount.append(el);
    },
    // Goal packages + yearly cards.
    more(mount) {
      const { packages, cards, byId } = window.YL;
      const visits = (p) => p.items.reduce((n, [, k]) => n + k, 0);
      const s = h(`<div><section class="more"><div class="wrap"><h2>Packages for a goal.</h2>
        <p class="intro">A few visits chosen around one goal, at 10 to 20% off the visit fees. Your care team checks suitability before the first visit.</p>
        <div class="pkgs"></div></div></section>
        <section class="mem"><div class="wrap"><h2>Membership.</h2><p class="lead">One card, one year. Half the fee on wellness sessions, and half on food.</p>
        <div class="perks"><div>${ic('check')}Half the fee on wellness sessions</div><div>${ic('check')}Half price on food at Yoda</div><div>${ic('check')}As many eligible visits as you like, for a year</div></div>
        <div class="tiers"></div><p class="mem-note">Member prices are for the people on the card: one person, two adults, or two adults and two children. Horizon assessments are not included. A clinician checks suitability for children on a family card.</p></div></section></div>`);
      packages.forEach((p) => {
        const inc = p.items.map(([id, n]) => `${n} × ${byId(id).name}`).join(', ');
        const c = h(`<article class="pkg"><button class="pk-ph" type="button" aria-label="${p.name}: details"><img src="${byId(p.items[0][0]).img}" alt="" loading="lazy"><span class="go-arrow" aria-hidden="true">${ic('arrow_forward')}</span></button><div class="bd"><h3><button class="pk-t" type="button">${p.name}</button></h3><p class="inc">${inc}</p>
          <div class="pr"><span class="price">${inr(p.price)}</span><s>${inr(p.list)}</s><span class="save">Save ${inr(p.list - p.price)}</span></div><p class="per">${visits(p)} visits · ${inr(Math.round(p.price / visits(p)))} a visit</p>
          <button class="btn sm" data-in="package:${p.id}">Add to your visit</button></div></article>`);
        c.querySelector('.pk-ph').onclick = c.querySelector('.pk-t').onclick = () => YLUI.pkDrawer(p);
        c.querySelector('.btn').onclick = () => YLUI.addPk(p);
        s.querySelector('.pkgs').append(c);
      });
      // 4 Dec (Chaitanya's prototype): build your own package, sent as a quote request.
      const bq = h(`<article class="pkg pkg-own"><div class="bd"><h3><button class="pk-t" type="button">Build your own package</button></h3><p class="inc">Choose the sessions and how many of each. Your care team sends a price with 10 to 20% off the visit fees.</p>
        <button class="btn sm ghost">Build a package</button></div></article>`);
      bq.querySelector('.pk-t').onclick = bq.querySelector('.btn').onclick = () => YLUI.quote();
      s.querySelector('.pkgs').append(bq);
      cards.forEach((k) => {
        const c = h(`<div class="tier"><div class="pcard ${k.id}" aria-hidden="true"><span class="uv"></span>${WM}<div class="t"><span>${k.name}</span><span>Member</span></div></div>
          <h3>${k.name} card</h3><p>${k.who} · one year</p><div class="row"><span class="price">${inr(k.price)}</span><button class="btn bone sm" data-in="card:${k.id}">Add to your visit</button></div></div>`);
        c.querySelector('button').onclick = () => {
          const mc = window.YL.memberCard(); if (mc) { YLUI.toast(`You already have the ${mc.name}, valid until ${mc.untilLabel}`); return; }
          if (cart.cardInCart()) { YLUI.toast('Your visit already has a card'); return; }
          cart.add({ type: 'card', id: k.id, name: `${k.name} card`, price: k.price, when: `${k.who} · one year` }); YLUI.toast(`${k.name} card added. Member prices now apply to sessions.`);
        };
        const pc = c.querySelector('.pcard');
        if (matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) {
          pc.onmousemove = (e) => { const r = pc.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; pc.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`; pc.style.setProperty('--sh', `${x * 120}%`); };
          pc.onmouseleave = () => { pc.style.transform = ''; pc.style.setProperty('--sh', '-40%'); };
        }
        s.querySelector('.tiers').append(c);
      });
      mount.append(...s.children);
    },
    // Add a package; a second copy is fine (for another person), and the message says so.
    addPk(p) {
      const { byId } = window.YL, inc = p.items.map(([id, k]) => `${k} × ${byId(id).name}`).join(', ');
      const n = cart.items.filter((i) => i.type === 'package' && i.id === p.id).length;
      cart.add({ type: 'package', id: p.id, name: p.name, price: p.price, list: p.list, when: `${inc} · visit times chosen at checkout`, visits: window.YL.pkVisits(p.id) });
      YLUI.toast(n ? `A second ${p.name} added. At checkout you choose who each one is for.` : `${p.name} added`);
    },
    // Generic side panel (same shell as package details): label, body html, foot html; returns the panel.
    side(lbl, body, foot) {
      let d = document.querySelector('.pdr');
      if (!d) { YLUI.pkShell(); d = document.querySelector('.pdr'); }
      d.setAttribute('aria-label', lbl); d.querySelector('.bar-t').textContent = lbl;
      d.querySelector('.pdr-b').innerHTML = body; d.querySelector('.pdr-f').innerHTML = foot;
      d.querySelector('.pdr-b').scrollTop = 0; document.body.classList.add('popen'); d.querySelector('.x').focus();
      return d;
    },
    pkShell() {
      if (document.querySelector('.pdr')) return;
      document.body.append(h('<div class="sheet-bg pbg"></div>'));
      const d = h(`<aside class="pdr" role="dialog" aria-modal="true" aria-label="Details"><div class="pdr-top"><p class="bar-t">Details</p><button class="x" type="button" aria-label="Close">${ic('close')}</button></div><div class="pdr-b"></div><div class="pdr-f"></div></aside>`);
      document.body.append(d);
      const close = () => document.body.classList.remove('popen');
      d.querySelector('.x').onclick = close; document.querySelector('.pbg').onclick = close;
    },
    // A request (clinical programme, enquiry, own package): no charge at checkout; the care team calls.
    addRequest(it) {
      if (cart.items.some((i) => i.type === 'request' && i.id === it.id && i.opt === it.opt)) { YLUI.toast(`${it.name} is already in your visit`); return; }
      cart.add(Object.assign({ type: 'request', price: 0 }, it)); document.body.classList.remove('popen'); YLUI.toast(`${it.name} request added`);
    },
    // Build your own package: sessions per device, then a quote request (10 to 20% off the visit fees, care team confirms).
    quote() {
      const { bookable } = window.YL; const n = {};
      const d = YLUI.side('Build your own package', `<h2>Build your own package</h2><p class="per">Choose how many visits of each session. Your care team confirms suitability and sends a price with 10 to 20% off the visit fees.</p>
        <div class="qrows">${bookable().map((t) => `<div class="qrow"><img src="${t.img}" alt=""><div><p class="nm">${t.name}</p><p class="mt">${inr(t.fee)} a visit</p></div><div class="stp"><button type="button" class="rm" data-q="${t.id}" data-d="-1" aria-label="One less ${t.name}">${ic('remove')}</button><span data-n="${t.id}">0</span><button type="button" class="rm" data-q="${t.id}" data-d="1" aria-label="One more ${t.name}">${ic('add')}</button></div></div>`).join('')}</div>`,
        `<span><span class="price" data-qt>${inr(0)}</span><small data-qs>Choose at least one visit</small></span><button class="btn" type="button" data-qgo disabled>Ask for a price</button>`);
      const sum = () => { let v = 0, tot = 0; bookable().forEach((t) => { v += n[t.id] || 0; tot += (n[t.id] || 0) * t.fee; });
        d.querySelector('[data-qt]').textContent = v ? `${inr(Math.round(tot * .8))} to ${inr(Math.round(tot * .9))}` : inr(0);
        d.querySelector('[data-qs]').textContent = v ? `${v} visits · ${inr(tot)} at the visit fees` : 'Choose at least one visit'; d.querySelector('[data-qgo]').disabled = !v; };
      d.querySelectorAll('[data-q]').forEach((b) => b.onclick = () => { const id = b.dataset.q; n[id] = Math.max(0, Math.min(20, (n[id] || 0) + +b.dataset.d)); d.querySelector(`[data-n="${id}"]`).textContent = n[id]; sum(); });
      d.querySelector('[data-qgo]').onclick = () => { const pick = bookable().filter((t) => n[t.id]); YLUI.addRequest({ id: 'own-' + pick.map((t) => t.id + n[t.id]).join('-'), name: 'Your own package', when: pick.map((t) => `${n[t.id]} × ${t.name}`).join(', ') + ' · we send your price' }); };
    },
    // Package details in a side drawer (opened from the card photo, arrow or name).
    pkDrawer(p) {
      const { byId } = window.YL;
      YLUI.pkShell(); const d = document.querySelector('.pdr');
      d.setAttribute('aria-label', 'Package details'); d.querySelector('.bar-t').textContent = 'Package details';
      const n = p.items.reduce((a, [, k]) => a + k, 0), inc = p.items.map(([id, k]) => `${k} × ${byId(id).name}`).join(', ');
      d.querySelector('.pdr-b').innerHTML = `<img class="pdr-ph" src="${byId(p.items[0][0]).img}" alt="">
        <h2>${p.name}</h2>
        <div class="pdr-pr"><span class="price">${inr(p.price)}</span><s>${inr(p.list)}</s><span class="save">Save ${inr(p.list - p.price)} · ${p.off}% off</span></div>
        <p class="per">${n} visits · ${inr(Math.round(p.price / n))} a visit, against ${inr(Math.round(p.list / n))} at the visit fee</p><p class="per">With a membership card: ${inr(Math.round(p.list / 2))} for the same visits.</p>
        <h4>What is included</h4>
        ${p.items.map(([id, k]) => { const t = byId(id); return `<div class="inc-row"><img src="${t.img}" alt=""><div><p class="nm"><span class="num">${k} ×</span> ${t.name}</p><p>${t.line}</p><p class="mt">${inr(t.fee)} a visit on its own</p></div></div>`; }).join('')}
        <h4>How it works</h4>
        <ul class="how"><li>${ic('check')}Choose a date and time for each visit at checkout.</li><li>${ic('check')}Book them close together or spread them out. The package has no expiry.</li><li>${ic('check')}Your care team checks the sessions suit you before the first visit.</li><li>${ic('check')}Prices exclude GST. GST may apply and is added at payment.</li></ul>`;
      const inCart = cart.items.some((i) => i.type === 'package' && i.id === p.id);
      d.querySelector('.pdr-f').innerHTML = `<span><span class="price">${inr(p.price)}</span><small>${n} visits</small></span><button class="btn" type="button">${inCart ? 'Add another' : 'Add to your visit'}</button>`;
      d.querySelector('.pdr-f .btn').onclick = () => { document.body.classList.remove('popen'); YLUI.addPk(p); };
      d.querySelector('.pdr-b').scrollTop = 0;
      document.body.classList.add('popen'); d.querySelector('.x').focus();
    },
    // Date strip: arrows for mouse users, and the chosen day stays in view after a redraw.
    dayStrip(el, keep) {
      let w = el.parentElement;
      if (!w.classList.contains('dwrap')) {
        w = document.createElement('div'); w.className = 'dwrap'; el.before(w); w.append(el);
        w.insertAdjacentHTML('afterbegin', `<button type="button" class="dnav prev" tabindex="-1" aria-hidden="true">${ic('arrow_forward')}</button>`);
        w.insertAdjacentHTML('beforeend', `<button type="button" class="dnav next" tabindex="-1" aria-hidden="true">${ic('arrow_forward')}</button>`);
        const [p, n] = w.querySelectorAll('.dnav'), by = () => Math.max(132, el.clientWidth - 96);
        p.onclick = () => el.scrollBy({ left: -by(), behavior: 'smooth' }); n.onclick = () => el.scrollBy({ left: by(), behavior: 'smooth' });
        el.addEventListener('scroll', () => YLUI.daySync(el), { passive: true });
        addEventListener('resize', () => YLUI.daySync(el));
      }
      if (keep != null) el.scrollLeft = keep;
      const on = el.querySelector('.day.on');
      if (on) { const x = on.offsetLeft - el.offsetLeft; if (x < el.scrollLeft) el.scrollLeft = x - 40; else if (x + on.offsetWidth > el.scrollLeft + el.clientWidth) el.scrollLeft = x + on.offsetWidth - el.clientWidth + 40; }
      YLUI.daySync(el); requestAnimationFrame(() => YLUI.daySync(el));
    },
    daySync(el) { const w = el.parentElement, [p, n] = w.querySelectorAll('.dnav'); if (!p) return; p.classList.toggle('off', el.scrollLeft <= 2); n.classList.toggle('off', el.scrollLeft + el.clientWidth >= el.scrollWidth - 2); },
    // Slot picker. opts: { therapy, mount, cta, onDone }
    // Horizon picker (Chaitanya's prototype, 7 Dec call): a date, then six 2-hour windows with numbered places 1 to 6 as dots.
    // Taken places are greyed; places held by other guests in this visit show as held. Picking a dot shows "Use this place" and,
    // when other Horizons in the visit have no time yet, "Same window for all", which fills the next free places in one click.
    // opts: { it, mount, others: other Horizon items in the visit, own: { day, m, place } of a saved booking, onPick(day, m, place, places), onAll(day, m, places),
    //         group: n = one window for n guests (8 Dec call): the footer takes n places together and onPick gets them all }
    hzPicker({ it, mount, others = [], own, onPick, onAll, group = 0 }) {
      const Y = window.YL, ds = days(14), pend = others.filter((x) => !x.day);
      let day = ds.some((d) => d.key === it.day) ? it.day : ds[0].key, sel = it.day === day && it.place ? { m: it.m, p: it.place } : null;
      const el = h(`<div class="pk hzp"><p class="lab lab-d">Choose a date</p><div class="days"></div>
        <p class="lab" style="margin-top:20px">Choose a window and a place</p>
        <p class="hz-legend"><span><i class="dt"></i>Available</span><span><i class="dt on"></i>Selected</span><span><i class="dt off"></i>Taken</span>${others.length ? '<span><i class="dt held"></i>Your guests</span>' : ''}</p><div class="wins"></div></div>`);
      const dEl = el.querySelector('.days'), wEl = el.querySelector('.wins');
      const drawDays = () => { const keep = dEl.scrollLeft; dEl.innerHTML = ''; ds.forEach((d) => { const b = h(`<button class="day ${d.key === day ? 'on' : ''}"><small>${d.dow}</small><strong>${d.d}</strong><small>${d.mon}</small></button>`); b.onclick = () => { day = d.key; sel = null; drawDays(); drawWins(); wEl.classList.remove('yl-fade'); void wEl.offsetWidth; wEl.classList.add('yl-fade'); }; dEl.append(b); }); YLUI.dayStrip(dEl, keep); };
      let lastWin = sel ? day + '|' + sel.m : null; // the "Place n selected" bar slides in only when it moves to a new window
      const freeIn = (m) => { const T = Y.hzTaken(day, m, own), held = others.filter((x) => x.day === day && x.m === m && x.place).map((x) => x.place); return [1, 2, 3, 4, 5, 6].filter((p) => !T.has(p) && !held.includes(p)); };
      const drawWins = () => {
        wEl.innerHTML = '';
        Y.arrivals.forEach((m) => {
          const g = Y.gone(day, m), T = Y.hzTaken(day, m, own), free = g ? [] : freeIn(m), on = sel && sel.m === m;
          const row = h(`<div class="win ${on ? 'on' : ''} ${free.length ? '' : 'full'}"><div class="wt"><strong>${Y.hzWin(m)}</strong><small>${g ? 'Time passed' : free.length ? `${free.length} of 6 places left` : 'Full'}</small></div><div class="dots" role="group" aria-label="Places, ${Y.hzWin(m)}"></div></div>`);
          const D = row.querySelector('.dots');
          for (let p = 1; p <= 6; p++) {
            const held = others.find((x) => x.day === day && x.m === m && x.place === p), off = g || T.has(p) || !!held, me = on && sel.p === p;
            const b = h(`<button type="button" class="dot ${me ? 'on' : ''} ${held ? 'held' : ''}" ${off ? 'disabled' : ''} aria-pressed="${me}" aria-label="Place ${p}${held ? ', held for ' + (held.guest || 'another guest') + ' in this visit' : off ? ', taken' : ''}"${held ? ` title="Held for ${(held.guest || 'another guest').replace(/"/g, '')}"` : ''}>${p}</button>`);
            b.onclick = () => { sel = { m, p }; drawWins(); };
            D.append(b);
          }
          if (on) {
            const rest = free.filter((p) => p !== sel.p), nxt = rest.filter((p) => p > sel.p).concat(rest.filter((p) => p < sel.p));
            const all = pend.length && onAll ? (nxt.length >= pend.length ? `<button type="button" class="btn ghost sm" data-all>Same window for all ${pend.length + 1}</button>` : `<span class="win-n">Only ${rest.length + 1} ${rest.length ? 'places' : 'place'} left here for ${pend.length + 1} guests</span>`) : '';
            const gp = group > 1 ? [sel.p, ...nxt.slice(0, group - 1)] : null, short = gp && gp.length < group;
            const f = h(`<div class="win-f${lastWin !== day + '|' + m ? ' yl-in' : ''}"><span class="win-s">${ic('check_circle')}${gp && !short ? `Places ${gp.slice().sort().join(', ')} for your ${group} guests` : `Place ${sel.p} selected`}</span><div class="win-b">${short ? `<span class="win-n">Only ${gp.length} ${gp.length > 1 ? 'places' : 'place'} left here for ${group} guests</span>` : all}<button type="button" class="btn sm" data-use ${short ? 'disabled' : ''}>${gp ? `Use for all ${group}` : 'Use this place'}</button></div></div>`);
            f.querySelector('[data-use]').onclick = () => onPick(day, m, sel.p, gp);
            const a = f.querySelector('[data-all]'); if (a) a.onclick = () => onAll(day, m, [sel.p, ...nxt.slice(0, pend.length)]);
            row.append(f); lastWin = day + '|' + m;
          }
          wEl.append(row);
        });
      };
      drawDays(); drawWins(); mount.innerHTML = ''; mount.append(el);
    },
    picker({ therapy: t, mount, cta = 'Add to your visit', onDone, onPick, day: d0, slots, self, hz }) {
      // hz = this guest's own Horizon (Chaitanya, 7 Dec call): its first 90 minutes are tests, so sessions start from 90 minutes after arrival.
      // A session that still overlaps the rest of the Horizon can be booked, with a note that pending tests and the consultation follow it.
      const HZ_FREE = 90;
      const hzBusy = (day, sm) => hz && hz.day === day && sm < hz.m + HZ_FREE && hz.m < sm + t.min;
      const hzLate = (day, sm) => hz && hz.day === day && sm >= hz.m + HZ_FREE && sm < hz.m + window.YL.HZ_MIN;
      const sl = () => cart.slots().filter((x) => x !== self);
      const ds = days(14); let day = ds.some((d) => d.key === d0) ? d0 : ds[0].key, m = null;
      const SER = window.YL.series; let n = 1;
      const fee = () => n > 1 ? window.YL.serPrice(t, n) : cart.hasCard() ? Math.round(t.fee / 2) : t.fee;
      const el = h(`<div class="pk"><h2 class="pk-h">${t.name}</h2><p class="pk-sub">${inr(t.fee)} a visit${cart.hasCard() ? ` · ${inr(fee())} with your card` : ''}</p>
        
        <p class="lab lab-d">Choose a date</p><div class="days"></div>
        <p class="lab" style="margin-top:20px">Choose a time</p><p class="hz-lead" hidden></p><div class="times"></div><p class="warn" hidden></p>
        <div class="pk-foot">${onPick ? '<span></span>' : `<span class="price">${inr(fee())}</span>`}<button class="btn" data-go disabled>${cta}</button></div>
        <p class="note">Slots include time to reset the room. Your care team confirms suitability before the session.</p></div>`);
      const serEl = el.querySelector('.ser'), serNote = el.querySelector('.ser-note'), labD = el.querySelector('.lab-d'), priceEl = el.querySelector('.pk-foot .price');
      const drawSer = () => {
        if (priceEl) priceEl.textContent = inr(fee());
        if (!serEl) return; serEl.innerHTML = '';
        SER.forEach((s) => { const p = s.n > 1 ? window.YL.serPrice(t, s.n) : (cart.hasCard() ? Math.round(t.fee / 2) : t.fee);
          const b = h(`<button type="button" role="radio" aria-checked="${n === s.n}" class="${n === s.n ? 'on' : ''}"><strong>${s.n === 1 ? '1 session' : s.n + ' sessions'}</strong><span>${inr(p)}</span><small>${s.n === 1 ? 'Single visit' : `Save ${s.off}% · ${s.valid}`}</small></button>`);
          b.onclick = () => { n = s.n; drawSer(); }; serEl.append(b); });
        const s = SER.find((x) => x.n === n);
        serNote.hidden = n === 1; if (n > 1) serNote.textContent = `${inr(Math.round(window.YL.serPrice(t, n) / n))} a session. Book your first session now and the other ${n - 1} any time within ${s.valid}, from My bookings.${cart.hasCard() ? ' The card price applies to single visits.' : ''}`;
        labD.textContent = n > 1 ? 'Choose the date of your first session' : 'Choose a date';
        if (priceEl) priceEl.textContent = inr(fee());
      };
      const dEl = el.querySelector('.days'), tEl = el.querySelector('.times'), go = el.querySelector('[data-go]'), warn = el.querySelector('.warn'), hzNote = el.querySelector('.hz-lead');
      const drawDays = () => { const keep = dEl.scrollLeft; dEl.innerHTML = ''; ds.forEach((d) => { const b = h(`<button class="day ${d.key === day ? 'on' : ''}"><small>${d.dow}</small><strong>${d.d}</strong><small>${d.mon}</small></button>`); b.onclick = () => { day = d.key; m = null; drawDays(); drawTimes(); }; dEl.append(b); }); YLUI.dayStrip(dEl, keep); };
      const drawTimes = () => {
        tEl.innerHTML = '';
        (slots ? slots(day) : times(t)).forEach((s) => {
          const busy = hzBusy(day, s.m), off = (slots ? s.off : taken(t.id, day, s.m) || sl().find((x) => x.unit === t.id && x.day === day && x.m === s.m)) || window.YL.gone(day, s.m) || busy;
          const ov = !off && sl().find((x) => x.day === day && s.m < x.m + x.dur && x.m < s.m + t.min);
          const b = h(`<button class="time ${m === s.m ? 'on' : ''} ${ov ? 'ov' : ''} ${s.sub != null ? 'hz' : ''}" ${off ? 'disabled' : ''} aria-label="${s.label}${s.sub ? ', ' + s.sub : ''}${busy ? ', during your Horizon tests' : off ? ', not available' : ov ? ', overlaps your visit' : ''}">${s.label}${s.sub ? `<small>${s.sub}</small>` : ''}</button>`);
          b.onclick = () => { m = s.m; drawTimes(); };
          tEl.append(b);
        });
        const late = m != null && hzLate(day, m), ov = m != null && sl().find((x) => x !== hz && x.day === day && m < x.m + x.dur && x.m < m + t.min);
        warn.hidden = !(late || ov);
        if (late) warn.textContent = `This overlaps your ${hz.name} at ${label(hz.m)}. If you still want to book it, any tests or consultation still pending are done after this session.`;
        else if (ov) warn.textContent = `This overlaps ${ov.name} at ${label(ov.m)}. Keep it only if it is for another guest.`;
        const lead = hz && hz.day === day && !slots ? `Your ${hz.name} starts at ${label(hz.m)}. Sessions that day start from ${label(hz.m + HZ_FREE)}.` : '';
        hzNote.hidden = !lead; hzNote.textContent = lead;
        go.disabled = m == null;
      };
      go.onclick = () => { if (onPick) { onPick(day, m); return; } if (n > 1) { const s = SER.find((x) => x.n === n); cart.add({ type: 'series', id: t.id, unit: t.id, name: `${t.name} · ${n} sessions`, n, valid: s.valid, price: window.YL.serPrice(t, n), day, m, dur: t.min, when: `First session ${dayLabel(day)}, ${label(m)} · ${n - 1} more to book within ${s.valid}` }); } else cart.add({ type: 'session', id: t.id, unit: t.id, name: t.name, price: t.fee, day, m, dur: t.min, when: `${dayLabel(day)}, ${label(m)}` }); onDone && onDone(); };
      drawSer(); drawDays(); drawTimes(); mount.innerHTML = ''; mount.append(el);
    },
  };
})();
// An "Added" button opens the visit instead of adding the item again (7 Dec, user).
document.addEventListener('click', (e) => { const b = e.target.closest('.btn.added[data-in]'); if (!b) return; e.preventDefault(); e.stopImmediatePropagation(); YLUI.openCart(); }, true);
// Keyboard focus stays inside an open panel (cart, drawers, menu) until it closes.
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Tab') return;
  const b = document.body.classList, panel = b.contains('popen') ? document.querySelector('.pdr') : b.contains('open') ? document.querySelector('.sheet') : b.contains('dopen') ? document.querySelector('.drawer') : document.querySelector('.mnav.open');
  if (!panel) return;
  const f = [...panel.querySelectorAll('a[href], button:not([disabled]):not([tabindex="-1"]), input:not([disabled]), select, [tabindex]:not([tabindex="-1"])')].filter((x) => x.offsetParent !== null);
  if (!f.length) return;
  const first = f[0], last = f[f.length - 1];
  if (!panel.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
  else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});
// Escape closes any open panel or menu.
document.addEventListener('keydown', (e) => { if (e.key !== 'Escape') return; document.body.classList.remove('open', 'dopen', 'popen'); document.querySelectorAll('.mnav.open, .modal-open').forEach((x) => x.classList.remove('open')); });
// Material Symbols Rounded icons for markup placeholders such as <span data-ic="close"></span>.
document.querySelectorAll('[data-ic]').forEach((e) => { e.outerHTML = YLUI.ic(e.dataset.ic); });
// When a panel closes, focus goes back to the button that opened it (cart QC 3 Dec).
(function () {
  let last = null; const inPanel = (e) => e.closest && e.closest('.sheet, .drawer, .pdr, .mnav, .toast');
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('button, a'); if (b && !inPanel(b)) last = b; }, true);
  document.addEventListener('focusin', (e) => { if (!inPanel(e.target)) last = e.target; });
  const open = () => /(^|\s)(open|dopen|popen)(\s|$)/.test(document.body.className);
  let was = open();
  new MutationObserver(() => { const now = open(); if (was && !now) { YLUI.endEdit(); if (last && last.isConnected && last.offsetParent) last.focus({ preventScroll: true }); } was = now; }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
})();

// Custom dropdowns (8 Dec, Shali: clean and spacious instead of the browser's own). Every <select> on the booking pages is upgraded
// in place: the native select stays in the page, hidden, as the value and still fires its change event, so existing code keeps working.
// Desktop: a list under the field (flips up near the bottom of the screen). Phone: a sheet from the bottom.
(function () {
  const { ic } = window.YLUI;
  const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const h = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const title = (sel) => { const l = sel.labels && sel.labels[0]; if (l) { const s = l.contains(sel) && l.querySelector('span'); return (s ? s.textContent : l.textContent).trim(); } return sel.getAttribute('aria-label') || 'Choose'; };
  const name = (sel) => sel.getAttribute('aria-label') || title(sel);
  let cur = null;

  function enhance(sel) {
    if (sel.dataset.dd || sel.multiple) return; sel.dataset.dd = '1';
    const b = document.createElement('button'); b.type = 'button'; b.className = 'dd-btn'; b.setAttribute('aria-haspopup', 'listbox'); b.setAttribute('aria-expanded', 'false');
    sel.classList.add('dd-native'); sel.tabIndex = -1; sel.setAttribute('aria-hidden', 'true'); sel.after(b); sel._dd = b;
    b._sync = () => { const o = sel.options[sel.selectedIndex], ph = !o || (o.disabled && o.value === ''); b.innerHTML = `<span class="dd-v${ph ? ' ph' : ''}">${esc(o ? o.text : '')}</span>${ic('expand_more')}`; b.setAttribute('aria-label', `${name(sel)}: ${o ? o.text : 'not chosen'}`); b.disabled = sel.disabled; };
    b._sync(); sel.addEventListener('change', b._sync); sel.addEventListener('focus', () => b.focus());
    b.onclick = () => (cur && cur.sel === sel ? close(true) : show(sel));
    b.onkeydown = (e) => { if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) { e.preventDefault(); show(sel); } };
  }

  function show(sel) {
    close();
    const b = sel._dd, sheet = matchMedia('(max-width: 600px)').matches;
    const opts = [...sel.options].filter((o) => !o.hidden && !(o.disabled && o.value === ''));
    const id = 'dd' + Math.random().toString(36).slice(2, 7), t = title(sel);
    const p = h(`<div class="dd-pop${sheet ? ' dd-sheet' : ''}">${sheet ? `<div class="dd-sh"><p>${esc(t)}</p><button type="button" class="dd-x" aria-label="Close">${ic('close')}</button></div>` : ''}
      <ul class="dd-list" role="listbox" tabindex="-1" aria-label="${esc(t)}">${opts.map((o, k) => { const act = o.value.startsWith('__');
        return `<li role="option" id="${id}-${k}" class="${act ? 'dd-act' : ''}${o.disabled ? ' dis' : ''}" aria-selected="${o.selected}"${o.disabled ? ' aria-disabled="true"' : ''}>${act ? ic('add') : ''}<span>${esc(act ? o.text.replace(/^\+\s*/, '') : o.text)}${o.dataset.sub ? `<small>${esc(o.dataset.sub)}</small>` : ''}</span>${o.selected ? ic('check') : ''}</li>`; }).join('')}</ul></div>`);
    const bg = sheet ? h('<div class="dd-bg"></div>') : null;
    if (bg) document.body.append(bg);
    document.body.append(p);
    const L = p.querySelector('.dd-list'), items = [...L.children];
    let act = Math.max(0, opts.findIndex((o) => o.selected && !(o.disabled && o.value === '')));
    const setAct = (k, scroll) => { if (!items.length) return; act = (k + items.length) % items.length; items.forEach((li, j) => li.classList.toggle('act', j === act)); L.setAttribute('aria-activedescendant', items[act].id); if (scroll) items[act].scrollIntoView({ block: 'nearest' }); };
    const place = () => {
      if (sheet) return;
      const r = b.getBoundingClientRect(), w = Math.max(r.width, 240), below = innerHeight - r.bottom - 16, need = Math.min(L.scrollHeight + 16, 360), up = below < need && r.top - 16 > below;
      p.style.width = w + 'px'; p.style.left = Math.max(12, Math.min(r.left, innerWidth - w - 12)) + 'px';
      p.style.maxHeight = Math.min(360, up ? r.top - 16 : below) + 'px';
      if (up) { p.style.top = 'auto'; p.style.bottom = (innerHeight - r.top + 6) + 'px'; } else { p.style.bottom = 'auto'; p.style.top = (r.bottom + 6) + 'px'; }
    };
    const choose = (k) => {
      const o = opts[k]; if (!o || o.disabled) return;
      const at = [...document.querySelectorAll('.dd-btn')].indexOf(b);
      close(true);
      if (!o.selected || o.value.startsWith('__')) { sel.value = o.value; sel.dispatchEvent(new Event('change', { bubbles: true })); }
      if (b.isConnected) b._sync();
      // The page may redraw on change (the cart does): put focus back on the same field once it is rebuilt.
      else setTimeout(() => { scan(); const n = document.querySelectorAll('.dd-btn')[at]; if (n && !document.querySelector('.fam-ov')) n.focus({ preventScroll: true }); }, 0);
    };
    let typed = '', tt;
    L.onkeydown = (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); setAct(act + 1, true); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); setAct(act - 1, true); }
      else if (e.key === 'Home') { e.preventDefault(); setAct(0, true); }
      else if (e.key === 'End') { e.preventDefault(); setAct(items.length - 1, true); }
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(act); }
      else if (e.key === 'Escape') { e.preventDefault(); close(true); }
      else if (e.key === 'Tab') close();
      else if (e.key.length === 1 && /\S/.test(e.key)) { clearTimeout(tt); typed += e.key.toLowerCase(); tt = setTimeout(() => (typed = ''), 600); const k = opts.findIndex((o, j) => j !== act && o.text.replace(/^\+\s*/, '').toLowerCase().startsWith(typed)); if (k >= 0) setAct(k, true); }
    };
    items.forEach((li, k) => { li.onclick = () => choose(k); li.onmousemove = () => { if (act !== k) setAct(k); }; });
    if (p.querySelector('.dd-x')) p.querySelector('.dd-x').onclick = () => close(true);
    const away = (e) => { if (!p.contains(e.target) && !b.contains(e.target)) close(); };
    const onScroll = (e) => { if (!sheet && !p.contains(e.target)) { if (!b.isConnected) close(); else place(); } };
    const onResize = () => close();
    document.addEventListener('mousedown', away, true); document.addEventListener('touchstart', away, true);
    addEventListener('scroll', onScroll, true); addEventListener('resize', onResize);
    cur = { sel, b, p, bg, off() { document.removeEventListener('mousedown', away, true); document.removeEventListener('touchstart', away, true); removeEventListener('scroll', onScroll, true); removeEventListener('resize', onResize); } };
    b.setAttribute('aria-expanded', 'true'); b.setAttribute('aria-controls', id + '-l'); L.id = id + '-l';
    place(); setAct(act, true); L.focus({ preventScroll: true });
  }

  function close(focus) {
    if (!cur) return;
    const { b, p, bg } = cur; cur.off(); cur = null;
    p.remove(); if (bg) bg.remove();
    b.setAttribute('aria-expanded', 'false'); b.removeAttribute('aria-controls');
    if (focus && b.isConnected) b.focus({ preventScroll: true });
  }

  const scan = () => document.querySelectorAll('select:not([data-dd])').forEach(enhance);
  new MutationObserver((ms) => {
    if (ms.some((m) => [...m.addedNodes].some((n) => n.nodeType === 1 && (n.tagName === 'SELECT' || n.querySelector('select'))))) scan();
    if (cur && !cur.b.isConnected) close();
  }).observe(document.documentElement, { childList: true, subtree: true });
  scan(); document.addEventListener('DOMContentLoaded', scan);
  window.YLUI.dropdowns = { scan, close };
})();


// 8 Dec (Shali): one customer across Mr Yoda, Yoda Longevity and My Health (spec: "One customer across Mr Yoda, Yoda Longevity and My Health").
// Links between the apps carry from=, ref= and return=, never a mobile number, name or email. An incoming return= is kept for this tab
// only when it is https on an allowed host; then a "Back to Mr Yoda / My Health" bar shows. The sign-in pass (pass=) is a server job and
// is only stripped from the address bar here.
(() => {
  const NAMES = { mryoda: 'Mr Yoda', myhealth: 'My Health' }, KEY = 'yl-back-v1';
  const HOSTS = ['mryoda-test-details.netlify.app', 'mryoda-my-health.netlify.app', 'mryoda.com'];
  const ok = (url) => { try { const x = new URL(url); return x.protocol === 'https:' && !x.username && !x.password && (HOSTS.includes(x.hostname) || x.hostname.endsWith('.mryoda.com')); } catch (e) { return false; } };
  const here = () => location.origin + location.pathname + location.hash;
  const link = (base, ref) => { const x = new URL(base); x.searchParams.set('from', 'longevity'); if (ref) x.searchParams.set('ref', ref); x.searchParams.set('return', here()); return x.href; };
  const get = () => { try { return JSON.parse(sessionStorage.getItem(KEY)); } catch (e) { return null; } };

  const q = new URLSearchParams(location.search), from = q.get('from'), ret = q.get('return');
  if (from || ret || q.has('pass')) {
    if (NAMES[from] && ret && ok(ret)) sessionStorage.setItem(KEY, JSON.stringify({ from, url: ret }));
    ['from', 'return', 'pass', 'ref'].forEach((k) => q.delete(k));
    history.replaceState(history.state, '', location.pathname + (q.toString() ? '?' + q : '') + location.hash);
  }

  const bar = () => {
    const b = get(); if (!b || !NAMES[b.from] || !ok(b.url) || document.querySelector('.xback')) return;
    const el = document.createElement('div'); el.className = 'xback';
    el.innerHTML = `<a href="${b.url.replace(/"/g, '%22')}">${window.YLUI.ic('arrow_forward')}Back to ${NAMES[b.from]}</a><button type="button" aria-label="Hide the back link">×</button>`;
    el.querySelector('button').onclick = () => { sessionStorage.removeItem(KEY); el.remove(); };
    document.body.prepend(el);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bar); else bar();
  window.YLUI.xapp = { ok, link, MRYODA: 'https://mryoda-test-details.netlify.app/' };
})();


// 8 Dec (Shali): pick an address on a map. Drop the pin on the building; the area and PIN code fill in from the map.
// Prototype: Leaflet + OpenStreetMap tiles and Nominatim search (light use only, per their usage policies). The live site swaps in its own maps provider
// (Google Maps Places or similar) behind the same mapPick(mount, start, onPick) call.
(() => {
  const CENTRE = [17.4344, 78.3866]; // Yoda Longevity, Inorbit Mall Road, Madhapur
  const HYD = { s: 17.2, n: 17.65, w: 78.2, e: 78.75 };
  const inHyd = (la, lo) => la > HYD.s && la < HYD.n && lo > HYD.w && lo < HYD.e;
  let lib;
  const load = () => lib || (lib = new Promise((ok, no) => {
    if (window.L) return ok(window.L);
    const c = document.createElement('link'); c.rel = 'stylesheet'; c.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css'; document.head.append(c);
    const j = document.createElement('script'); j.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'; j.onload = () => ok(window.L); j.onerror = () => { lib = null; no(); }; document.head.append(j);
  }));
  let glLib; // MapLibre and its Leaflet bridge, loaded once after Leaflet
  const gl = () => glLib || (glLib = new Promise((ok, no) => {
    const add = (src, next) => { const j = document.createElement('script'); j.src = src; j.onload = next; j.onerror = () => { glLib = null; no(); }; document.head.append(j); };
    const c = document.createElement('link'); c.rel = 'stylesheet'; c.href = 'https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.css'; document.head.append(c);
    add('https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.js', () => add('https://unpkg.com/@maplibre/maplibre-gl-leaflet@0.0.22/leaflet-maplibre-gl.js', ok));
  }));
  const NOM = 'https://nominatim.openstreetmap.org/';
  const areaOf = (a = {}) => [...new Set([a.road, a.neighbourhood || a.residential || a.quarter, a.suburb || a.city_district].filter(Boolean))].slice(0, 3).join(', ');
  const tidy = (s) => [...new Set(String(s).split(', ').filter((p) => !/^(Ward |Greater Hyderabad|.* mandal$|.* Zone$|Telangana$|India$|\d{6}$)/.test(p)))].slice(0, 5).join(', ');
  const pinOf = (a = {}) => (String(a.postcode || '').match(/\d{6}/) || [''])[0];

  window.YLUI.mapPick = (mount, start, onPick) => {
    const ic = window.YLUI.ic;
    mount.innerHTML = `<div class="mp"><div class="mp-top"><div class="mp-s"><input type="search" placeholder="Search your building, street or area" aria-label="Search for your address on the map" autocomplete="off"><ul class="mp-r" role="listbox" hidden></ul></div>
      <button type="button" class="mp-loc"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="2.5" fill="currentColor"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3" stroke="currentColor" stroke-width="2" fill="none"/></svg>Use my location</button></div>
      <div class="mp-map" role="application" aria-label="Map. Move the map to put the pin on your building."><span class="mp-pin" aria-hidden="true"></span><p class="mp-load">Loading the map…</p></div>
      <p class="mp-st" role="status">${start && start.lat ? 'Pinned on the map. Move the map to change it.' : 'Move the map so the pin sits on your building.'}</p></div>`;
    const q = (k) => mount.querySelector(k), st = (t, bad) => { q('.mp-st').textContent = t; q('.mp-st').classList.toggle('bad', !!bad); };
    load().then((L) => {
      if (!mount.isConnected) return;
      q('.mp-load').remove();
      const m = L.map(q('.mp-map'), { zoomControl: true, attributionControl: true, scrollWheelZoom: 'center', touchZoom: 'center' }).setView(start && start.lat ? [start.lat, start.lng] : CENTRE, start && start.lat ? 17 : 14);
      // review 31 (Shali: "check snazzy map for a better cleaner version"). Snazzy styles only run on Google Maps with a key, and CARTO's light tiles now need a key too.
      // So: OpenFreeMap's "Positron" vector style (OpenStreetMap data, no key), recoloured to our bone and ink, drawn through MapLibre inside Leaflet.
      // If the vector library or style cannot load, the OpenStreetMap tiles of review 30 are used instead.
      const OSM = '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>';
      const raster = () => L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: OSM }).addTo(m);
      gl().then(() => fetch('https://tiles.openfreemap.org/styles/positron')).then((r) => r.json()).then((sty) => {
        if (!mount.isConnected) return;
        const C = { land: '#f7f4ee', water: '#e4e0d7', green: '#efebe2', built: '#f1ede5', bldg: '#e9e4da', road: '#ffffff', edge: '#ddd7cc', rail: '#d5cfc4', text: '#6f6a62', halo: '#f7f4ee' };
        sty.layers = sty.layers.filter((l) => !/poi|housenumber|aeroway|ferry/i.test(l.id)); // no shop and landmark icons: the guest is finding a building, not a cafe
        sty.layers.forEach((l) => { const p = l.paint || (l.paint = {}), id = l.id;
          if (l.type === 'background') p['background-color'] = C.land;
          else if (l.type === 'fill') p['fill-color'] = /water/.test(id) ? C.water : /park|wood|grass|landcover|green/.test(id) ? C.green : /building/.test(id) ? C.bldg : C.built;
          else if (l.type === 'fill-extrusion') p['fill-extrusion-color'] = C.bldg;
          else if (l.type === 'line') p['line-color'] = /water/.test(id) ? C.water : /rail/.test(id) ? C.rail : /casing|boundary|tunnel/.test(id) ? C.edge : C.road;
          else if (l.type === 'symbol') { p['text-color'] = C.text; p['text-halo-color'] = C.halo; p['text-halo-width'] = 1.2; if (l.layout && l.layout['icon-image']) delete l.layout['icon-image']; }
          if (l.type === 'fill' && p['fill-outline-color']) p['fill-outline-color'] = C.edge; });
        L.maplibreGL({ style: sty, attribution: OSM + ' &copy; <a href="https://openfreemap.org" target="_blank" rel="noopener">OpenFreeMap</a>' }).addTo(m);
        q('.mp-map').classList.add('mp-gl');
      }).catch(raster);
      m.attributionControl.setPrefix('<a href="https://leafletjs.com" target="_blank" rel="noopener">Leaflet</a>'); // review 30: credit kept, without the coloured flag
      let t, n = 0;
      const look = async () => {
        const c = m.getCenter(), k = ++n;
        if (!inHyd(c.lat, c.lng)) { st('Home collection is in Hyderabad. Move the pin inside the city.', true); return; }
        st('Finding the address…');
        try {
          const r = await (await fetch(`${NOM}reverse?format=jsonv2&addressdetails=1&zoom=18&accept-language=en&lat=${c.lat.toFixed(6)}&lon=${c.lng.toFixed(6)}`)).json();
          if (k !== n || !mount.isConnected) return;
          const a = r.address || {}, area = areaOf(a), pin = pinOf(a);
          st(area ? `Pinned: ${area}${pin ? ', ' + pin : ''}. Now add your flat number and building below.` : 'Pinned. Add the area and PIN code yourself.');
          onPick({ lat: +c.lat.toFixed(6), lng: +c.lng.toFixed(6), area, pin });
        } catch (e) { if (k === n && mount.isConnected) { st('Pinned. We could not read the address here, so add the area and PIN code yourself.'); onPick({ lat: +c.lat.toFixed(6), lng: +c.lng.toFixed(6), area: '', pin: '' }); } }
      };
      m.on('movestart', () => q('.mp-map').classList.add('moving'));
      m.on('moveend', () => { q('.mp-map').classList.remove('moving'); clearTimeout(t); t = setTimeout(look, 500); });
      q('.mp-loc').onclick = () => {
        if (!navigator.geolocation) return st('This browser cannot share your location. Search or move the map instead.', true);
        st('Finding you…');
        navigator.geolocation.getCurrentPosition((p) => m.setView([p.coords.latitude, p.coords.longitude], 18), () => st('Location is off. Search or move the map instead.', true), { enableHighAccuracy: true, timeout: 10000 });
      };
      const inp = q('.mp-s input'), ul = q('.mp-r'); let st2;
      const hide = () => { ul.hidden = true; ul.innerHTML = ''; };
      inp.oninput = () => { clearTimeout(st2); const v = inp.value.trim(); if (v.length < 3) return hide(); st2 = setTimeout(async () => {
        try {
          const r = await (await fetch(`${NOM}search?format=jsonv2&limit=5&countrycodes=in&bounded=1&viewbox=${HYD.w},${HYD.n},${HYD.e},${HYD.s}&accept-language=en&q=${encodeURIComponent(v)}`)).json();
          if (inp.value.trim() !== v) return;
          ul.innerHTML = r.length ? r.map((x, i) => `<li role="option" tabindex="-1" data-i="${i}">${tidy(x.display_name).replace(/</g, '&lt;')}</li>`).join('') : '<li class="none">No match in Hyderabad. Try a nearby landmark.</li>';
          ul.hidden = false;
          ul.querySelectorAll('[data-i]').forEach((li) => li.onmousedown = li.onclick = (e) => { e.preventDefault(); const x = r[+li.dataset.i]; hide(); inp.value = li.textContent; m.setView([+x.lat, +x.lon], 18); });
        } catch (e) { hide(); }
      }, 450); };
      inp.onkeydown = (e) => {
        const li = [...ul.querySelectorAll('[data-i]')], i = li.indexOf(document.activeElement);
        if (e.key === 'ArrowDown' && li.length) { e.preventDefault(); li[0].focus(); }
        if (e.key === 'Escape') hide();
      };
      ul.onkeydown = (e) => {
        const li = [...ul.querySelectorAll('[data-i]')], i = li.indexOf(document.activeElement);
        if (e.key === 'ArrowDown') { e.preventDefault(); (li[i + 1] || li[i]).focus(); }
        if (e.key === 'ArrowUp') { e.preventDefault(); (li[i - 1] || inp).focus(); }
        if (e.key === 'Enter' && li[i]) { e.preventDefault(); li[i].click(); inp.focus(); }
        if (e.key === 'Escape') { hide(); inp.focus(); }
      };
      inp.onblur = () => setTimeout(() => { if (!ul.contains(document.activeElement)) hide(); }, 150);
      setTimeout(() => m.invalidateSize(), 50);
    }).catch(() => { q('.mp-load').textContent = 'The map did not load. Type your address below.'; q('.mp-loc').hidden = true; q('.mp-s').hidden = true; q('.mp-st').hidden = true; });
  };
  window.YLUI.mapLink = (a) => a && a.lat ? `https://www.google.com/maps?q=${a.lat},${a.lng}` : '';
})();

// 8 Dec review 19: when a side panel opens, its contents settle in a beat after it (base.css .enter); once per open, never on a redraw.
(() => {
  const PANELS = { open: '.sheet', popen: '.pdr', dopen: '.drawer' };
  let was = new Set();
  const tick = () => {
    const now = new Set(Object.keys(PANELS).filter((c) => document.body.classList.contains(c)));
    now.forEach((c) => {
      if (was.has(c)) return;
      const p = document.querySelector(PANELS[c]); if (!p) return;
      p.classList.remove('enter'); void p.offsetWidth; p.classList.add('enter');
      clearTimeout(p._enterT); p._enterT = setTimeout(() => p.classList.remove('enter'), 900);
    });
    was = now;
  };
  const go = () => new MutationObserver(tick).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  if (document.body) go(); else document.addEventListener('DOMContentLoaded', go);
})();
