// Yoda Longevity booking data, 3 Dec 2026. Source: "Yoda Longevity Pricing and Daily Slots - Updated Clinical Packages.pdf"
// (Chaitanya, WhatsApp 3 Dec 11:59). Fees in INR before taxes. Slots: 8 am start, block = session + reset.
window.YL = (function () {
  const img = (n) => `/assets/img/well-cinema-${n}-1200.webp`;
  const therapies = [
    { id: 'hbot', group: 'oxygen', name: 'Hyperbaric oxygen therapy', line: 'Oxygen in a pressurised chamber, with a session selected by the clinician.', min: 60, block: 90, fee: 15000, img: img('hbot') },
    { id: 'hydrogen', group: 'oxygen', name: 'Hydrogen inhalation', line: 'A seated inhalation session through a nasal cannula, supervised throughout.', min: 30, block: 40, fee: 10000, img: img('hydrogen') },
    { id: 'redlight', group: 'light', name: 'Full-body red light', line: 'Red and near-infrared light in a full-body bed. Gentle warmth, nothing more.', min: 20, block: 30, fee: 10000, img: img('full-light') },
    { id: 'led', group: 'light', name: 'Facial LED dome', line: 'A focused light session for the face while you recline with eye protection.', min: 20, block: 30, fee: 5000, img: img('face-dome') },
    { id: 'sauna', group: 'heat', name: 'Infrared sauna', line: 'Warmth that builds slowly in the cabin. Good after training.', min: 30, block: 40, fee: 7000, img: img('sauna') },
    { id: 'plunge', group: 'heat', name: 'Cold plunge', line: 'A supervised cold-water immersion. Staff guide entry and exit.', min: 10, block: 20, fee: 5000, img: img('plunge') },
    { id: 'contrast', group: 'heat', name: 'Contrast therapy', line: 'Sauna and cold plunge together, for guests who already enjoy both.', min: 40, block: 50, fee: 10000, img: img('contrast') },
    { id: 'pemf', group: 'recovery', name: 'Full-body PEMF mat', line: 'Rest on a mat that delivers a gentle pulsed magnetic field.', min: 30, block: 40, fee: 6000, img: img('pemf') },
    { id: 'compression', group: 'recovery', name: 'Compression boots or sleeve', line: 'Air chambers squeeze and release in sequence for tired legs or arms.', min: 25, block: 35, fee: 5000, img: img('compression') },
    { id: 'braingym', group: 'mind', name: 'RLX BrainGym', line: 'A guided power nap on a lounger, with sound and gentle motion.', min: 20, block: 30, fee: 15000, img: img('braingym') },
    { id: 'aurasens', group: 'mind', name: 'RLX Aurasens', line: 'Music, coloured light and vibration on a lounger, for quiet rest.', min: 30, block: 40, fee: 15000, img: img('vibro') },
    // 4 Dec, Chaitanya's prototype: these are booked through the care team ("Enquire"), not online. fee null = fee on enquiry.
    { id: 'relounge', group: 'recovery', enq: true, name: 'reLounge ZeroG', line: 'A zero-gravity lounger with warmth and gentle stimulation for the back.', min: 20, block: 30, fee: 15000, img: img('relounge') },
    { id: 'gvac', group: 'recovery', enq: true, name: 'Gharieni G-Vac', line: 'A lower-body session using cycles of pressure and release.', min: 30, block: 40, fee: 15000, img: img('capsule') },
    { id: 'chromozone', group: 'light', enq: true, name: 'MLX ChromoZone', line: 'A relaxation session using coloured light.', min: 30, block: 40, fee: 15000, img: img('chromozone') },
    { id: 'standing', group: 'light', enq: true, name: 'Standing red light panel', line: 'A standing red and near-infrared light panel, also used during the Horizon break.', min: 8, block: 15, fee: null, img: img('local-light') },
    { id: 'welnamis', group: 'mind', enq: true, name: 'Welnamis', line: 'A quiet rest session with sound and low-frequency vibration.', min: 30, block: 40, fee: null, img: img('vibro') },
    { id: 'eleve-chair', group: 'mind', enq: true, name: 'ELEVE vibro-acoustic chair', line: 'A seated session with sound and vibration.', min: 20, block: 30, fee: null, img: img('braingym') },
  ];
  const bookable = () => therapies.filter((t) => !t.enq);
  // Clinical programmes, 4 Dec: sections 04-06 of the 3 Dec PDF, grouped as in Chaitanya's prototype. Booked as a consultation
  // request with no charge at checkout; the clinician confirms suitability, plan and fee. opts price null = fee set at consultation.
  const clinGroups = [
    { id: 'regen', name: 'Regenerative care', line: 'Weight management and body contouring, planned by a specialist.', img: img('capsule') },
    { id: 'hormone', name: 'Hormones and peptides', line: 'A specialist reviews symptoms, results and goals before any treatment.', img: img('chromozone') },
    { id: 'skin', name: 'Skin and anti-ageing', line: 'A dermatologist assesses your skin and selects the treatment.', img: img('fotona') },
    { id: 'iv', name: 'IV care', line: 'Each infusion is prescribed for a medical need after assessment.', img: img('hydrogen') },
  ];
  const F = (name, price, line) => ({ name, price, line });
  const clinical = [
    { id: 'wt-ess', g: 'regen', name: 'Weight Essentials', line: 'An initial weight assessment, four doctor consultations and four injections if prescribed.', opts: [F('Full programme', 40000, 'Initial assessment, 4 consultations and 4 prescribed injections of semaglutide or tirzepatide.'), F('Single visit', 12500, 'One visit, as your clinician recommends.')] },
    { id: 'wt-iv', g: 'regen', name: 'Weight Essentials + IV', line: 'Weight Essentials with four nutrition follow-ups and up to four individually prescribed IVs.', opts: [F('Full programme', 75000, 'Weight Essentials, 4 nutrition follow-ups and up to 4 doctor-selected IVs.'), F('Single visit', 20000, 'One visit, as your clinician recommends.')] },
    { id: 'wt-contour', g: 'regen', name: 'Weight & Contour', line: 'Weight Essentials + IV with four body-contouring sessions (RF, or EMS with RF).', opts: [F('Full programme', 140000, 'Weight Essentials + IV and 4 body-contouring sessions.')] },
    { id: 'rf', g: 'regen', name: 'RF Contour', line: 'Radiofrequency body contouring for one assessed area.', opts: [F('4 sessions', 40000, 'One body area.'), F('1 session', 15000, 'One body area.')] },
    { id: 'ems', g: 'regen', name: 'EMS Contour', line: 'Body contouring using electrical muscle stimulation.', opts: [F('4 sessions', 60000, ''), F('1 session', 20000, '')] },
    { id: 'physio', g: 'regen', name: 'Physiotherapy', line: 'Added to a weight programme when your clinician recommends it.', opts: [F('Consultation', null, '')] },
    { id: 'home-inj', g: 'regen', name: 'Home visit for a prescribed injection', line: 'We give an injection already prescribed in your plan, at home.', opts: [F('Home visit', 1500, '')] },
    { id: 'hf-women', g: 'hormone', name: 'Women’s Hormone Focus', line: 'Symptoms, results and follow-up for concerns such as PCOS, thyroid changes or raised prolactin. Nutrition and skin care can be added.', opts: [F('Consultation', null, '')] },
    { id: 'hf-men', g: 'hormone', name: 'Men’s Hormone Focus', line: 'Symptoms, hormone results, your goals and follow-up with a specialist.', opts: [F('Consultation', null, '')] },
    { id: 'pf-weight', g: 'hormone', name: 'Peptide Focus for Weight', line: 'Eligibility, prescription and monitoring under the weight programmes.', opts: [F('Weight Essentials', 40000, ''), F('Weight Essentials + IV', 75000, '')] },
    { id: 'pf-hormone', g: 'hormone', name: 'Peptide Focus for Hormones', line: 'Specialist review for a diagnosed hormone disorder.', opts: [F('Consultation', null, '')] },
    { id: 'pf-hair', g: 'hormone', name: 'Peptide Focus for Hair', line: 'A scalp assessment to find the cause of hair loss and discuss care.', opts: [F('Consultation', null, '')] },
    { id: 'pf-skin', g: 'hormone', name: 'Peptide Focus for Skin', line: 'A skin assessment and optional topical care for fine lines.', opts: [F('Consultation', null, '')] },
    { id: 'skin-base', g: 'skin', name: 'Skin Baseline', line: 'A dermatologist consultation and Canfield facial imaging.', opts: [F('Assessment', 3500, '')] },
    { id: 'pico', g: 'skin', name: 'PICO Tone', line: 'PICO laser for pigmentation or uneven skin tone.', opts: [F('3 sessions', 39999, ''), F('1 session', 15000, '')] },
    { id: 'pico-duo', g: 'skin', name: 'PICO Tone Duo', line: 'Three PICO laser sessions and three IVs, after a dermatology review.', opts: [F('Programme', 29999, '')] },
    { id: 'pico-trio', g: 'skin', name: 'PICO Tone Trio', line: 'Three PICO laser sessions, three IVs and an injectable treatment such as a skin booster.', opts: [F('Programme', 45999, '')] },
    { id: 'fotona-duo', g: 'skin', name: 'Fotona Tone Duo', line: 'Three Fotona laser sessions with three IVs in total.', opts: [F('Programme', 65000, '')] },
    { id: 'acne', g: 'skin', name: 'Acne Focus', line: 'Dermatology assessment and treatment for active acne.', opts: [F('Consultation', null, '')] },
    { id: 'ink', g: 'skin', name: 'Ink Fade Laser', line: 'Laser tattoo removal for the assessed area.', opts: [F('3 sessions', 39999, ''), F('1 session', 15000, '')] },
    { id: 'iv-weight', g: 'iv', name: 'Weight Support IV', line: 'Four infusions within Weight Essentials + IV, each for a medical need.', opts: [F('With Weight Essentials + IV', 75000, '')] },
    { id: 'iv-hyd', g: 'iv', name: 'Hydration Essentials IV', line: 'An assessment of your fluid needs and whether IV fluids are right for you.', opts: [F('Consultation', null, '')] },
    { id: 'iv-nut', g: 'iv', name: 'Nutrient Essentials IV', line: 'A review of vitamin or mineral needs and whether an infusion is needed.', opts: [F('Consultation', null, '')] },
    { id: 'iv-iron', g: 'iv', name: 'Iron Infusion', line: 'For confirmed iron-deficiency anaemia, when IV iron is the right treatment.', opts: [F('Consultation', null, '')] },
    { id: 'iv-prenatal', g: 'iv', name: 'Prenatal IV Care', line: 'An obstetrician reviews antenatal results and the need for an infusion.', opts: [F('Consultation', null, '')] },
    { id: 'iv-nad', g: 'iv', name: 'NAD+ Infusion', line: 'An NAD+ infusion, discussed with your clinician first.', opts: [F('Consultation', null, '')] },
    { id: 'iv-skin3', g: 'iv', name: 'Skin Tone IV 3', line: 'A three-infusion pigmentation course, discussed with a dermatologist.', opts: [F('3 infusions', 25999, '')] },
    { id: 'iv-skin6', g: 'iv', name: 'Skin Tone IV 6', line: 'A six-infusion pigmentation course, discussed with a dermatologist.', opts: [F('6 infusions', 45999, '')] },
  ];
  const fromOf = (c) => { const p = c.opts.map((o) => o.price).filter((x) => x != null); return p.length ? Math.min(...p) : null; };
  // Mr Yoda tests (Chaitanya's prototype, 4 Dec) + the two add-ons from the 3 Dec PDF. Done during a Horizon, or on their own with home collection.
  const tests = [
    { id: 'DNA Decoder Comprehensive', g: 'gene', name: 'DNA Decoder Comprehensive', line: 'Your genes across health, medicine response, nutrition and fitness.', price: 49999, img: '/assets/img/addons-editorial/dna-comprehensive.webp' },
    { id: 'DNA Decoder Basic', g: 'gene', name: 'DNA Decoder Basic', line: 'An introduction to inherited and long-term health risks.', price: 16999, img: '/assets/img/addons-editorial/dna.webp' },
    { id: 'MedMatch', g: 'gene', name: 'MedMatch', line: 'How your genes may shape your response to certain medicines.', price: 16999, img: '/assets/img/addons-editorial/medicine.webp' },
    { id: 'Nutrigenomics', g: 'gene', name: 'Nutrigenomics', line: 'How your body handles food and nutrients.', price: 16999, img: '/assets/img/addons-editorial/nutrition.webp' },
    { id: 'Sports Genetics', g: 'gene', name: 'Sports Genetics', line: 'Genetic traits linked to performance and recovery.', price: 16999, img: '/assets/img/addons-editorial/fitness.webp' },
    { id: 'Gut Microbiome', g: 'other', name: 'Gut Microbiome', line: 'A stool-based profile of your gut microorganisms.', price: 15000, img: '/assets/img/addons-editorial/microbiome.webp' },
    { id: 'Food Intolerance', g: 'other', name: 'Food Intolerance', line: 'Food-related symptoms, with targeted testing where it helps.', price: 15000, img: '/assets/img/addons-editorial/food.webp' },
  ];
  // Chaitanya 4 Dec 11:35: single blood tests (CBC, lipid...) are not on the Yoda Longevity site; they are booked in the Mr Yoda flow.
  const testGroups = [{ id: 'gene', name: 'Genetic tests' }, { id: 'other', name: 'Gut and food' }];
  const groups = [
    { id: 'oxygen', name: 'Oxygen and hydrogen', line: 'Breathe easy in a supervised setting.' },
    { id: 'light', name: 'Light', line: 'Red and near-infrared light for skin and comfort.' },
    { id: 'heat', name: 'Heat and cold', line: 'Sauna, plunge, or both in one visit.' },
    { id: 'recovery', name: 'Recovery', line: 'For tired legs, back and muscles.' },
    { id: 'mind', name: 'Mind and body', line: 'Guided rest, sound and gentle motion.' },
  ];
  const packages = [
    { id: 'p-led', name: 'Facial LED for fine lines', items: [['led', 4]], list: 20000, off: 10, price: 18000 },
    { id: 'p-legs', name: 'Tired leg relief', items: [['compression', 4]], list: 20000, off: 10, price: 18000 },
    { id: 'p-warm', name: 'Post-training warmth and recovery', items: [['sauna', 2], ['compression', 2]], list: 24000, off: 15, price: 20400 },
    { id: 'p-contrast', name: 'Contrast and leg recovery', items: [['contrast', 2], ['compression', 2]], list: 30000, off: 15, price: 25500 },
    { id: 'p-rest', name: 'Guided rest and music', items: [['braingym', 3], ['aurasens', 3]], list: 90000, off: 20, price: 72000 },
    { id: 'p-red', name: 'Full-body red light visits', items: [['redlight', 4]], list: 40000, off: 10, price: 36000 },
  ];
  // Card covers its own people only (Chaitanya 3 Dec 7:07 PM): Individual 1, Couple 2, Family 2 adults + 2 children.
  const cards = [
    { id: 'c-1', name: 'Individual', who: 'One person', people: 1, price: 99999 },
    { id: 'c-2', name: 'Couple', who: 'Any two people', people: 2, price: 149000 }, // 8 Dec call: any two people, not only two adults
    { id: 'c-4', name: 'Family', who: 'Two adults and two children', people: 4, price: 199999 },
  ];
  // 4 Dec: Chaitanya "we don't have 5/10 sessions" (old document). Single visits only; kept as a one-entry list so older carts still read.
  const series = [{ n: 1, off: 0 }];
  const serPrice = (t, n) => { const s = series.find((x) => x.n === n) || { off: 0 }; return Math.round(t.fee * n * (100 - s.off) / 100); };
  const inr = (n) => '₹' + n.toLocaleString('en-IN');
  const byId = (id) => therapies.find((t) => t.id === id);

  // Daily grid: 8:00 start, one staffed unit. Chaitanya 3 Dec: last booking starts at 6 pm (600 min), nothing starts after 6.
  function times(t) {
    const out = [];
    for (let m = 0; m <= 600; m += t.block) {
      const h = 8 + Math.floor(m / 60), mm = m % 60;
      const h12 = ((h + 11) % 12) + 1, ap = h < 12 ? 'AM' : 'PM';
      out.push({ m, label: `${h12}:${String(mm).padStart(2, '0')} ${ap}` });
    }
    return out;
  }
  // Demo availability: deterministic so the concept looks the same on every load.
  function taken(tid, day, m) {
    let s = 0; for (const c of tid + day + m) s = (s * 31 + c.charCodeAt(0)) % 997;
    return s % 5 === 0 || s % 7 === 0;
  }
  // First bookable day: opening day (14 Dec) or today, whichever is later (cart QC 3 Dec: no past dates after opening).
  const keyOf = (x) => `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`;
  function firstDay() { const o = new Date(2026, 11, 14), t = new Date(); t.setHours(0, 0, 0, 0); return t > o ? t : o; }
  const firstKey = () => keyOf(firstDay());
  // A start time that has already gone (or is within the hour) on today's date.
  const gone = (day, m) => { const n = new Date(); return day === keyOf(n) && 480 + m <= n.getHours() * 60 + n.getMinutes() + 60; };
  // Horizon arrivals and places left (moved here so the cart can change a Horizon time too).
  // 8 Dec (Chaitanya's mail, 2:08 PM): windows are 150 minutes, five a day (8:00, 10:30, 1:00, 3:30, 6:00), still six guests each. Was 120 minutes, six a day.
  const HZ_MIN = 150, arrivals = [0, 150, 300, 450, 600];
  function hzLeft(day, m) { let s = 0; for (const c of day + m) s = (s * 31 + c.charCodeAt(0)) % 997; return s % 6; }
  // Numbered Horizon places, 1 to 6 in each 150-minute window (Chaitanya, 7 Dec call). Places held by other guests are a fixed
  // demo set (6 minus hzLeft of them) plus any place already in a booking saved on this device. own = { day, m, place } to leave out.
  function hzTaken(day, m, own) {
    let s = 7; for (const c of day + ':' + m) s = (s * 31 + c.charCodeAt(0)) % 9973;
    const order = [1, 2, 3, 4, 5, 6].map((p) => [p, (p * 37 + s) % 11]).sort((a, b) => a[1] - b[1]).map((x) => x[0]);
    const t = new Set(order.slice(0, 6 - hzLeft(day, m)));
    bookings.all().forEach((b) => b.items.forEach((i) => { if (i.type === 'horizon' && i.day === day && i.m === m && i.place) t.add(i.place); }));
    if (own && own.day === day && own.m === m && own.place) t.delete(own.place);
    return t;
  }
  const hzWin = (m) => `${label(m)} - ${label(m + HZ_MIN)}`;
  function days(n = 14) {
    const out = []; const d = firstDay();
    for (let i = 0; i < n; i++) {
      const x = new Date(d); x.setDate(d.getDate() + i);
      out.push({ key: `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`, dow: x.toLocaleDateString('en-IN', { weekday: 'short' }), d: x.getDate(), mon: x.toLocaleDateString('en-IN', { month: 'short' }) });
    }
    return out;
  }
  // Tiny cart, shared by the concepts.
  // Visit cart, kept in localStorage so it follows the guest across pages. Each item:
  // { type: horizon | addon | session | package | card, id, name, price (full fee), when, day, m (minutes after 8 am), dur, unit, guest }
  const KEY = 'yl-visit-v2';
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
  const label = (m) => { const h = 8 + Math.floor(m / 60), mm = m % 60; return `${((h + 11) % 12) + 1}:${String(mm).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`; };
  const dayLabel = (key) => { const x = new Date(key + 'T00:00:00'); return x.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' }); };
  // Package visits are picked at checkout (Chaitanya 3 Dec). Each package item carries visits: [{ id, name, unit, dur, day, m, when }].
  const pkVisits = (id) => { const p = packages.find((x) => x.id === id); return p ? p.items.flatMap(([tid, n]) => Array.from({ length: n }, () => { const t = byId(tid); return { id: tid, name: t.name, unit: tid, dur: t.min }; })) : []; };
  // Packages removed 5 Dec (Chaitanya): drop any left in a saved cart.
  const cart = { items: load(KEY, []).filter((i) => i.type !== 'package').map((i) => { // a Horizon saved on the old 120-minute windows picks its window again
      if (i.type === 'horizon') { i.dur = HZ_MIN; if (i.m != null && !arrivals.includes(i.m)) { Object.assign(i, { day: null, m: null, place: null, when: 'Date and arrival time chosen at checkout' }); delete i.col; delete i.colDay; delete i.fast; } } return i; }),
    add(it) { this.items.push(it); this.emit(); }, remove(i) { this.items.splice(i, 1); this.emit(); }, clear() { this.items = []; this.emit(); },
    // A card in this visit, or one the signed-in guest bought in the last year (QC 3 Dec).
    hasCard() { return this.items.some((i) => i.type === 'card') || !!memberCard(); },
    cardInCart() { return this.items.some((i) => i.type === 'card'); },
    hasHorizon() { return this.items.some((i) => i.type === 'horizon'); },
    // Cardholders pay half the visit fee on wellness sessions, and on package visits (half the package's visit fees,
    // as in Chaitanya's prototype), never on Horizon (Chaitanya 3 Dec 7:07 PM). Requests carry no charge.
    priceOf(it) {
      if (!this.covered(it)) return it.price;
      if (it.type === 'session') return Math.round(it.price / 2);
      if (it.type === 'package' && it.list) return Math.min(it.price, Math.round(it.list / 2));
      return it.price;
    },
    // The card in this visit (or bought earlier): Individual 1 person, Couple 2, Family 4 (Chaitanya 3 Dec 7:07 PM).
    cardInfo() { const c = this.items.find((i) => i.type === 'card') || memberCard(); if (!c) return null; const k = cards.find((x) => x.id === c.id) || {}; return { name: c.name, people: k.people || 1 }; },
    // Who the member prices go to: the account holder first, then guests in the order they appear, up to the card's people.
    // Items with no guest yet (before checkout step 2) count as the account holder.
    memberGuests() {
      const c = this.cardInfo(); if (!c) return [];
      // 8 Dec call: a card is in people's names. Once its members are chosen, member prices go to exactly those people.
      const ci = this.items.find((i) => i.type === 'card') || memberCard(); if (ci && ci.holderNames && ci.holderNames.length) return ci.holderNames.slice();
      const u = user.get() || {}, me = (u.name || '').trim() || 'You', order = [me];
      this.items.forEach((x) => { if (x.type !== 'session' && x.type !== 'package') return; const g = (x.guest || '').trim() || me; if (!order.includes(g)) order.push(g); });
      return order.slice(0, c.people);
    },
    covered(it) {
      if ((it.type !== 'session' && it.type !== 'package') || !this.cardInfo()) return false;
      const u = user.get() || {}, me = (u.name || '').trim() || 'You';
      return this.memberGuests().includes((it.guest || '').trim() || me);
    },
    // A session or package for someone the card does not cover.
    notCovered(it) { return (it.type === 'session' || it.type === 'package') && !!this.cardInfo() && !this.covered(it); },
    requestsOnly() { return this.items.length > 0 && this.items.every((i) => i.type === 'request'); },
    total() { return this.items.reduce((a, b) => a + this.priceOf(b), 0); },
    saved() { return this.items.reduce((a, b) => a + (b.price - this.priceOf(b)), 0); },
    // Same room already booked at that time in this visit (one unit per room).
    // Everything with a time: items plus package visits.
    slots() { return this.items.flatMap((i) => (i.visits ? i.visits.map((v) => Object.assign({ name: v.name }, v)) : [i])).filter((i) => i.day && i.m != null); },
    sameUnit(unit, day, m) { return this.slots().find((i) => i.unit === unit && i.day === day && i.m === m); },
    // Anything else in the visit that overlaps this time on this day.
    overlap(day, m, dur) { return this.slots().find((i) => i.day === day && m < i.m + i.dur && i.m < m + dur); },
    // atPay: also require every package visit to have a time (picked at checkout).
    issues(atPay) {
      const out = [];
      if (atPay && this.items.some((i) => i.visits && i.visits.some((v) => !v.day))) out.push('Choose a date and time for each package visit.');
      if (atPay && this.items.some((i) => (i.type === 'session' || i.type === 'horizon') && !i.day)) out.push('Choose a date and time for each Horizon and session.');
      if (this.slots().some((s) => s.day < firstKey() || gone(s.day, s.m))) out.push('Some times in your visit have passed. Choose new times for them.');
      return out;
    },
    subs: [], on(f) { this.subs.push(f); f(this); },
    emit() { localStorage.setItem(KEY, JSON.stringify(this.items)); this.subs.forEach((f) => f(this)); } };
  window.addEventListener('storage', (e) => { if (e.key === KEY) { cart.items = load(KEY, []); cart.subs.forEach((f) => f(cart)); } });
  // Signed-in guest and their bookings (front-end stand-in until the booking system is connected).
  const user = { get() { return load('yl-user-v1', null); }, set(u) { localStorage.setItem('yl-user-v1', JSON.stringify(u)); }, clear() { localStorage.removeItem('yl-user-v1'); } };
  const bookings = { all() { return load('yl-bookings-v1', []); }, add(b) { const a = this.all(); a.unshift(b); localStorage.setItem('yl-bookings-v1', JSON.stringify(a)); },
    save(list) { localStorage.setItem('yl-bookings-v1', JSON.stringify(list)); } };
  // My Health app. Chaitanya asked for the app link 3 Dec; until it arrives this opens the My Health section of the home page.
  const MYHEALTH = 'https://mryoda-my-health.netlify.app/'; // Chaitanya 3 Dec 7:10 PM: use the existing My Health link (login linked)
  const MAP = 'https://maps.google.com/?q=Yoda+Longevity+Inorbit+Mall+Road+Madhapur+Hyderabad+500081';
  function memberCard() {
    const u = user.get(); if (!u || !u.mobile) return null;
    const year = 365 * 864e5;
    for (const bk of bookings.all()) { if (bk.mobile !== u.mobile || Date.now() - new Date(bk.made) > year) continue; const c = bk.items.find((i) => i.type === 'card'); if (c) { const until = new Date(new Date(bk.made).getTime() + year); return Object.assign({ until, untilLabel: until.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) }, c); } }
    return null;
  }
    // Meal with a Horizon: after the visit, but for the 6 pm arrival it is served during the visit, before 7:45 pm (Chaitanya 3 Dec: no food after 7:45).
  const mealTxt = (m) => (m >= 600 ? 'meal served before 7:45 PM' : 'meal after your visit');
  // Booking rules from Chaitanya 3 Dec 7:10 PM.
  const RULES = {
    fasting: 'Come fasting for your Horizon. If you eat before, some blood results will be missing from your report.',
    change: 'Change a time up to 24 hours before your visit.',
    cancel: 'Cancel up to 48 hours before for a full refund to the way you paid.',
    results: 'Test results follow the usual Mr Yoda report times.',
  };
  const horizons = [
    { id: 'men', name: 'Horizon for Men', tags: 'Heart · Metabolic · Prostate · Fitness', price: 22500, list: 25000, img: '/assets/img/hands/model-men-1200.webp?v=4' },
    { id: 'women', name: 'Horizon for Women', tags: 'Hormones · Bone · Breast · Metabolic', price: 22500, list: 25000, img: '/assets/img/hands/model-women-1200.webp?v=4' },
    { id: 'children', name: 'Horizon for Children', tags: 'Ages 7 to 17 · Growth · Vision · Hearing · Dental', price: 18000, list: 20000, img: '/assets/img/hands/model-children-1200.webp?v=4' },
  ];

  // Health questions before wellness sessions (Chaitanya's prototype, 4 Dec 11:13 AM). defer = high, plain = moderate
  // (both: lounge doctor reviews before use), mild = usual checks. Nothing here stops the booking.
  const QS = {
    soreness: ['After your usual exercise, do you have familiar mild muscle soreness with normal recovery and no new pain or swelling?', 'mild'],
    lightWarm: ['On a previous light-bed visit, did you feel only comfortable warmth that stopped after the session, with no skin reaction or eye pain? Choose No for a first visit.', 'mild'],
    heatNow: ['Do you have a fever, feel dehydrated or feel light-headed today?', 'defer'],
    heartNow: ['Do you have unstable heart symptoms or uncontrolled blood pressure?', 'defer'],
    heatReview: ['Have you fainted in heat, have reduced heat sensation, or take medicines that affect fluid balance?'],
    pregnancy: ['Are you pregnant or could you be pregnant?', 'pemf'],
    coldReaction: ['Have you had hives or a severe reaction to cold?', 'defer'],
    circulation: ["Have you been diagnosed with Raynaud's or another blood vessel condition?"],
    coldSafety: ['Do you have an unstable heart rhythm, unexplained fainting or difficulty entering or leaving the plunge safely?', 'defer'],
    hotCold: ['Have you had significant symptoms when switching between hot and cold?', 'defer'],
    lightHold: ['Do you have photosensitivity, a current reaction to light or a new or changing skin lesion in the treatment area?', 'defer'],
    eyeProtection: ['Are you unable to use the required eye protection?', 'defer'],
    lightReview: ['Do you take light-sensitive medicines, have an eye condition or have you recently had a skin or eye procedure?'],
    faceSkin: ['Do you have a skin infection, severe dermatitis or a history of pigment sensitivity?'],
    bedHeat: ['Do you have difficulty tolerating heat in the light bed?'],
    bedPosition: ['Would it be difficult to position yourself safely in the light bed?', 'defer'],
    clot: ['Do you have a known or suspected blood clot, a newly painful swollen limb or an active skin infection?', 'defer'],
    fluid: ['Do you have worsening heart failure or fluid in the lungs?', 'defer'],
    limb: ['Do you have an artery condition, an open wound, recent surgery or reduced feeling in the limb?'],
    lung: ['Do you have an untreated collapsed lung (pneumothorax)?', 'defer'],
    chamberHistory: ['Do you have ear, sinus or lung problems, a history of seizures or a risk of low blood sugar?'],
    chamberReview: ['Have you had a recent procedure or are you taking medicines your chamber specialist has yet to review?'],
    breathingNow: ['Do you have new breathlessness, chest symptoms or a low oxygen reading?', 'defer'],
    oxygenHistory: ['Do you have significant heart or lung disease or use supplemental oxygen?'],
    implantE: ['Do you have a pacemaker or another electronic medical implant?', 'defer'],
    implantO: ['Do you have another implant that has yet to be checked for this mat?'],
    earNow: ['Do you have active vertigo, ear pain or marked distress from sound?', 'defer'],
    brainHistory: ['Do you have vibration sensitivity, migraines or a history of seizures, including light-triggered seizures?'],
    audioHistory: ['Do you have tinnitus, migraines triggered by vibration or difficulty tolerating headphones?'],
  };
  const QG = { heat: ['heatNow', 'heartNow', 'heatReview', 'pregnancy'], cold: ['coldReaction', 'heartNow', 'circulation', 'coldSafety', 'pregnancy'], light: ['lightHold', 'eyeProtection', 'lightReview'] };
  const devQs = {
    sauna: [...QG.heat, 'soreness'], led: [...QG.light, 'faceSkin'], compression: ['clot', 'fluid', 'limb', 'soreness'], plunge: QG.cold,
    contrast: [...new Set([...QG.heat, ...QG.cold, 'hotCold'])], redlight: [...QG.light, 'bedHeat', 'bedPosition', 'lightWarm'],
    braingym: ['earNow', 'brainHistory'], aurasens: ['earNow', 'audioHistory'], hydrogen: ['breathingNow', 'oxygenHistory', 'pregnancy'],
    pemf: ['implantE', 'implantO', 'pregnancy'], hbot: ['lung', 'chamberHistory', 'chamberReview'],
  };
  // ok | mild | review (moderate) | high | pending
  function screenOf(id, ans) {
    const q = devQs[id] || []; if (!q.length) return 'ok';
    if (q.some((k) => !ans || !ans[k])) return 'pending';
    const flags = q.filter((k) => ans[k] === 'yes' || ans[k] === 'unsure');
    const hard = flags.filter((k) => QS[k][1] === 'defer' || QS[k][1] === id);
    if (hard.some((k) => ans[k] === 'yes')) return 'high';
    if (flags.some((k) => ans[k] === 'unsure' || QS[k][1] !== 'mild')) return 'review';
    return flags.length ? 'mild' : 'ok';
  }

  return { HZ_MIN, hzTaken, hzWin, MYHEALTH, QS, devQs, screenOf, MAP, RULES, horizons, keyOf, series, serPrice, mealTxt, firstKey, gone, arrivals, hzLeft, memberCard, therapies, bookable, groups, packages, cards, clinGroups, clinical, fromOf, tests, testGroups, inr, byId, times, taken, days, cart, label, dayLabel, user, bookings, pkVisits };
})();
