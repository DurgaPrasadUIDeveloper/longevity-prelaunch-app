import { cards } from '@/data/booking/cards';
import { formatRupees, horizonList, horizons } from '@/data/horizons';
import { bookingLink, routes } from '@/lib/routes';
import type { CardId } from '@/types/booking';
import type { HorizonId } from '@/types/content';

/* Home page content, written once and rendered by the sections in components/sections/home. Copy is the static site's. */

/* ---------- Hero ---------- */

export interface HeroSlide {
  /** Phone-portrait crop. */
  portrait: string;
  src1600: string;
  src2560: string;
  width: number;
  height: number;
}

const slide = (name: string, v: string, portraitV: string, height: number): HeroSlide => ({
  portrait: `/assets/img/hero-photo/${name}-portrait.webp?v=${portraitV}`,
  src1600: `/assets/img/hero-photo/${name}-1600.webp?v=${v}`,
  src2560: `/assets/img/hero-photo/${name}-2560.webp?v=${v}`,
  width: 2560,
  height,
});

/** The ten crossfading hero photos, in order: arrival, assessment, longevity, regenerative, skin. */
export const heroSlides: readonly HeroSlide[] = [
  slide('reception-cine', '2', '9', 1086),
  slide('reception-apple', '2', '2', 1094),
  slide('cafe-barista', '5', '5', 1429),
  slide('svc-ct', '10', '10', 1086),
  slide('svc-blood', '2', '9', 1429),
  slide('svc-mammo', '10', '9', 1086),
  slide('svc-hbot', '3', '2', 1086),
  slide('svc-plunge', '2', '2', 1429),
  slide('lounge-lowangle', '5', '5', 1717),
  slide('svc-skin', '1', '1', 1086),
];

export const hero = {
  title: { before: 'A place where time ', nowrap: 'and ageing', after: ' slow down' },
  sub: 'Know your biological age, and the full picture behind it. CT imaging, heart and fitness tests and a full lab panel, all read by one physician in about 150 minutes.',
  primaryCta: { label: 'Know your biological age', href: bookingLink.horizon() },
  assess: { label: 'View the Horizon Assessment', href: routes.horizon.men },
  footText:
    'A clinical longevity centre, where every result is read with you and care continues long after your visit.',
  facts: [
    'A radiologist reads every scan',
    'One physician, one report',
    'About 150 minutes',
    'Results kept in My Health',
  ],
  tip: 'My Health is your health record app. Every report, scan summary and your biological age, in one place and compared year on year.',
  tipLabel: 'What is My Health?',
} as const;

/* ---------- The Horizon Assessment ---------- */

export const horizonIntro = {
  title: 'The Horizon Assessment.',
  subhead: 'Know your health today. Shape the years ahead.',
  body: '150 minutes, and you know where your body stands. We check nine areas, from a CT scan to your eyes and skin. Then one physician reads every result with you, including your biological age, and tells you what to focus on next.',
} as const;

export interface PathwayCard {
  horizon: HorizonId;
  /** Static-site class suffix (qx-male / qx-female / qx-junior). */
  cls: 'male' | 'female' | 'junior';
  elementId?: string;
  hand: { src: string; src700: string; src1200: string };
  line: string;
  name: string;
  audience: string;
  tags: string;
  price: string;
  was: string;
  href: string;
}

const hand = (who: string) => ({
  src: `/assets/img/hands/model-${who}-1200.webp?v=4`,
  src700: `/assets/img/hands/model-${who}-700.webp?v=5`,
  src1200: `/assets/img/hands/model-${who}-1200.webp?v=4`,
});

const PATHWAY_EXTRA: Record<HorizonId, Pick<PathwayCard, 'cls' | 'elementId' | 'hand' | 'line'>> = {
  men: {
    cls: 'male',
    hand: hand('men'),
    line: 'The full assessment, plus a focus on prostate health and physical performance.',
  },
  women: {
    cls: 'female',
    hand: hand('women'),
    line: 'The full assessment, plus menstrual and menopausal health, bone, and breast imaging when your physician recommends it.',
  },
  children: {
    cls: 'junior',
    elementId: 'junior-horizon',
    hand: hand('children'),
    line: 'For ages 7 to 17. A paediatrician checks growth, posture and strength, along with vision, hearing and teeth, so you can see how your child is growing, year by year.',
  },
};

export const pathwayCards: readonly PathwayCard[] = horizonList.map((h) => ({
  horizon: h.id,
  ...PATHWAY_EXTRA[h.id],
  name: h.name,
  audience: h.audience,
  tags: h.tags.join(' · '),
  price: formatRupees(h.price),
  was: formatRupees(h.list),
  href: routes.horizon[h.id],
}));

/* ---------- How your visit works ---------- */

export const visit = {
  title: 'How your visit works.',
  steps: [
    {
      title: 'Book.',
      text: 'Choose your Horizon and a two-and-a-half-hour session. You can add family members to the same booking.',
    },
    {
      title: 'Before you arrive.',
      text: 'Pay online and receive your booking reference, session time and preparation notes. Prefer to give blood at home? Choose a morning home collection when you book, so the fasting part is done before you arrive.',
    },
    {
      title: 'Arrive.',
      text: 'Reception checks you in and gives you a wristband. It carries your visit from room to room, so nobody asks your name twice.',
    },
    {
      title: 'Your assessment.',
      text: 'Move through the rooms booked for you, at an even pace, with tea between tests.',
    },
    {
      title: 'Your consultation.',
      text: 'Your physician takes you through every result. If a result needs more time, it shows as pending in My Health and your physician follows up.',
    },
    {
      title: 'Leave with your report.',
      text: 'Your signed report is printed for you, and the same report opens in My Health. If your physician recommends a recovery session, add it the same day when time allows, or book it for later.',
    },
  ],
} as const;

/* ---------- What you leave with ---------- */

export const leaveWith = {
  title: 'What you leave with.',
  body: [
    "One report that tells you what's healthy, what needs attention and what to do first. Your physician goes through it with you before you leave.",
    'Results are read together, so you can see how your waist, your liver and your heart connect.',
  ],
  /** The three-item strip; `nowrap` keeps "physician-reviewed" on one line. */
  strip: [
    { text: '38 checks' },
    { text: 'One ', nowrap: 'physician-reviewed', after: ' report' },
    { text: 'A plan for your next 12 months' },
  ],
  cta: { label: 'Book your Horizon', href: bookingLink.horizon() },
} as const;

/* ---------- The horizon within (genetic add-ons) ---------- */

export interface AddonItem {
  title: string;
  text: string;
  tag: string;
  src640: string;
  src1200: string;
}

const addon = (file: string, v: string, title: string, text: string, tag: string): AddonItem => ({
  title,
  text,
  tag,
  src640: `/assets/img/cards/beyond-${file}-640.webp${v}`,
  src1200: `/assets/img/cards/beyond-${file}-1200.webp${v}`,
});

export const beyond = {
  title: 'The horizon within.',
  intro:
    'Your genes add one more layer to the picture. These tests are optional and priced separately; results reach you after your visit.',
  dna: {
    title: 'DNA Decoder Comprehensive',
    text: 'A wider genetic profile: inherited conditions, medicine response, nutrition and fitness traits.',
    wide1600: '/assets/img/addons-editorial/dna-wide-1600.webp?v=2',
    wide2560: '/assets/img/addons-editorial/dna-wide-2560.webp?v=2',
    phone640: '/assets/img/cards/beyond-dna-comprehensive-640.webp',
    phone1200: '/assets/img/cards/beyond-dna-comprehensive-1200.webp',
  },
  addons: [
    addon(
      'medmatch',
      '',
      'MedMatch',
      'Genetic testing explores your response to certain medicines, supporting personalised prescribing.',
      'Medication response',
    ),
    addon(
      'nutrigenomics',
      '',
      'Nutrigenomics',
      'Genetic insights into food and nutrient metabolism, alongside your diet and current nutritional health.',
      'Nutrition and metabolism',
    ),
    addon(
      'sports',
      '?v=5',
      'Sports Genetics',
      'Selected genetic traits linked to physical performance and recovery, alongside your fitness and body-composition assessment.',
      'Exercise-related traits',
    ),
    addon(
      'gut',
      '?v=6',
      'Gut Microbiome',
      'A stool-based profile of gut microorganisms and their diversity, adding context to digestive health.',
      'Gut microbiome profile',
    ),
    addon(
      'food',
      '?v=5',
      'Food Intolerance',
      'Assessment of food-related symptoms and dietary patterns, with targeted testing where appropriate.',
      'Food-related symptoms',
    ),
  ] satisfies AddonItem[],
} as const;

/* ---------- Care that follows the findings ---------- */

export interface CareChip {
  label: string;
  /** Static-site service key; used to swap the panel photo. */
  service: string;
  href: string;
}

export interface CareImage {
  src800: string;
  src1600: string;
  /** A chip's service key: the photo shows while that chip is hovered or focused. */
  forService?: string;
}

export interface CareTile {
  id: string;
  cls: string;
  title: string;
  desc: string;
  images: readonly CareImage[];
  chips: readonly CareChip[];
  cta: { id: string; label: string; href: string };
}

const careImg = (name: string, v: string, forService?: string): CareImage => ({
  src800: `/assets/img/care-svc/care-${name}-800.webp?v=${v}`,
  src1600: `/assets/img/care-svc/care-${name}-1600.webp?v=${v}`,
  ...(forService ? { forService } : {}),
});

export const care = {
  title: 'Care that follows the findings.',
  intro: 'Your physician recommends what comes next, based on what the assessment shows.',
  tiles: [
    {
      id: 'longevity',
      cls: 'cf-longevity',
      title: 'Longevity',
      desc: 'Recovery sessions chosen around your results.',
      images: [careImg('hbot', '1'), careImg('plunge', '1', 'longevity-heat-cold')],
      chips: [
        {
          label: 'Hyperbaric oxygen therapy',
          service: 'longevity-oxygen-inhalation',
          href: bookingLink.sessions('hbot'),
        },
        {
          label: 'Red light therapy',
          service: 'longevity-light-therapy',
          href: bookingLink.sessions('redlight'),
        },
        {
          label: 'Sauna and cold plunge',
          service: 'longevity-heat-cold',
          href: bookingLink.sessions('contrast'),
        },
        {
          label: 'Zero-gravity recovery',
          service: 'longevity-physical-recovery',
          href: bookingLink.sessions('relounge'),
        },
        {
          label: 'Brain training and relaxation',
          service: 'longevity-mind-body',
          href: bookingLink.sessions('braingym'),
        },
      ],
      cta: { id: 'open-register-longevity', label: 'Book a session', href: bookingLink.sessions() },
    },
    {
      id: 'regenerative',
      cls: 'cf-regenerative',
      title: 'Regenerative',
      desc: 'Physician-led treatment for weight, hormones and energy.',
      images: [careImg('iv', '3')],
      chips: [
        {
          label: 'Weight management',
          service: 'regenerative-weight-management',
          href: bookingLink.clinical('wt-ess'),
        },
        {
          label: 'Hormone health',
          service: 'regenerative-hormone-optimisation',
          href: bookingLink.clinical('hormone'),
        },
        {
          label: 'Peptide care',
          service: 'regenerative-peptide-care',
          href: bookingLink.clinical('pf-weight'),
        },
        {
          label: 'IV therapy',
          service: 'regenerative-iv-therapy',
          href: bookingLink.clinical('iv'),
        },
        {
          label: 'Vitality injections',
          service: 'regenerative-vitality-injections',
          href: bookingLink.clinical('regen'),
        },
      ],
      cta: {
        id: 'open-register-regenerative',
        label: 'Book a treatment',
        href: bookingLink.clinical('regen'),
      },
    },
    {
      id: 'skin-ageing',
      cls: 'cf-anti-ageing',
      title: 'Skin and anti-ageing',
      desc: 'Clinical skin care, from pigmentation to scars.',
      images: [careImg('skin', '1')],
      chips: [
        {
          label: 'Skin analysis',
          service: 'skin-skin-assessment',
          href: bookingLink.clinical('skin-base'),
        },
        {
          label: 'Pigmentation and tone',
          service: 'skin-pigmentation-tone',
          href: bookingLink.clinical('pico'),
        },
        {
          label: 'Texture and renewal',
          service: 'skin-texture-rejuvenation',
          href: bookingLink.clinical('fotona-duo'),
        },
        {
          label: 'Acne and scars',
          service: 'skin-acne-scars',
          href: bookingLink.clinical('acne'),
        },
        {
          label: 'Hair and tattoo removal',
          service: 'skin-hair-tattoo',
          href: bookingLink.clinical('ink'),
        },
      ],
      cta: {
        id: 'open-register-skin',
        label: 'Book a treatment',
        href: bookingLink.clinical('skin'),
      },
    },
  ] satisfies CareTile[],
} as const;

/* ---------- Programmes ---------- */

export interface Programme {
  key: string;
  title: string;
  desc: string;
  who: string;
  what: string;
}

export const programmes = {
  title: 'Your Horizon. Your next 90 days.',
  intro:
    'For goals that need more than one visit: a personal plan, clinical follow-up and regular reviews with your physician.',
  items: [
    {
      key: 'vitality',
      title: 'Horizon Vitality',
      desc: 'Energy and sleep, rebuilt over 90 days.',
      who: 'You sleep eight hours and still wake up tired. Your reports say normal; you don’t feel normal.',
      what: 'Your care team starts from your Horizon results and changes a few things at a time (sleep first, then food, movement and recovery). Once a month you sit down together, see what’s shifted and adjust the plan.',
    },
    {
      key: 'metabolic',
      title: 'Horizon Metabolic',
      desc: 'Weight and blood sugar, managed with your physician.',
      who: 'You want your weight or blood sugar down. Maybe you’re just starting. Maybe you’ve been on tablets for years.',
      what: 'A nutritionist plans meals around the food already cooked in your kitchen, and your care team checks in on WhatsApp. Your doctor’s prescriptions stay exactly as they are.',
    },
    {
      key: 'fertility',
      title: 'Horizon Fertility',
      desc: 'Clinical support while you plan a family.',
      who: 'Couples trying for a baby, naturally or with IUI or IVF coming up.',
      what: 'Eggs and sperm take about 90 days to develop, so that’s the window we work in. You each get your own meal plan, plus live yoga and stress sessions online, timed to your doctor’s plan.',
    },
    {
      key: 'hormonal',
      title: 'Horizon Hormonal',
      desc: 'PCOD care that treats cycles, weight and skin together.',
      who: 'Women with PCOS or PCOD, or with periods that don’t come on time and weight that won’t shift.',
      what: 'Your care team works on what you eat and how you move, for your cycle and your weight at once, and checks in on WhatsApp. Medicines stay with your doctor. We’ll never ask you to stop anything they’ve prescribed.',
    },
  ] satisfies Programme[],
  includes: ['Personal plan', 'Clinical follow-up', 'Progress reviews'],
  note: 'Programmes are separate from the Horizon Assessment.',
  cta: { label: 'Book a consultation', href: bookingLink.clinical() },
  dialog: { who: 'Who it’s for', what: 'What’s included', close: 'Close programme details' },
} as const;

/* ---------- Membership ---------- */

export interface MembershipTier {
  id: CardId;
  name: string;
  price: string;
  who: string;
  ariaLabel: string;
}

/** Home's shorter wording per card; names and prices come from the booking card data. */
const TIER_COPY: Record<CardId, { who: string; aria: string }> = {
  'c-1': { who: 'One person', aria: 'one person' },
  'c-2': { who: 'Any two people', aria: 'two adults' },
  'c-4': { who: 'Two adults, two children', aria: 'two adults, two children' },
};

export const membership = {
  kicker: 'Membership',
  title: 'One card. A year of Yoda.',
  intro: 'Half the fee on wellness sessions and half price on food, all year.',
  tiers: cards.map((c): MembershipTier => {
    const price = formatRupees(c.price);
    return {
      id: c.id,
      name: c.name,
      price,
      who: TIER_COPY[c.id].who,
      ariaLabel: `${c.name} card, ${TIER_COPY[c.id].aria}, ${price} a year`,
    };
  }),
  choose: 'Choose',
  href: bookingLink.membership(),
  note: 'One year · GST may apply · Horizon assessments not included',
} as const;

/* ---------- My Health ---------- */

export interface MyHealthFeature {
  /** Element id (mh-…); the phone mock-up lives in src/content/myhealth/<id without "mh-">.html. */
  id: string;
  title: string;
  desc: string;
}

export const myHealth = {
  title: 'Your health, in one record.',
  lead: 'Everything from your assessment, and everything after it, sits in the My Health app.',
  bottom: 'Each year sits beside the last, so you can see which way your health is moving.',
  features: [
    {
      id: 'mh-reports',
      title: 'Reports',
      desc: 'Lab, imaging, genetic and Horizon reports, kept in one record.',
    },
    {
      id: 'mh-insights',
      title: 'Insights',
      desc: 'Your results side by side, with AI-assisted notes your physician explains.',
    },
    {
      id: 'mh-consultations',
      title: 'Care',
      desc: 'Book consultations and follow-ups with your care team.',
    },
    {
      id: 'mh-nutrition',
      title: 'Nutrition',
      desc: 'A plan from your nutritionist, built on your results.',
    },
    {
      id: 'mh-fitness',
      title: 'Fitness',
      desc: 'A programme from your coach that changes as your numbers do.',
    },
    {
      id: 'mh-daily-log',
      title: 'Daily log',
      desc: 'Meals, workouts and wearable data, logged in a minute.',
    },
  ] satisfies MyHealthFeature[],
} as const;

/* ---------- About ---------- */

export const about = {
  title: 'About Yoda Longevity.',
  items: [
    {
      title: 'Our story',
      sub: 'One visit, the whole picture.',
      text: 'Yoda Longevity brings a full health assessment, clinical care and recovery into one centre in Madhapur. Scans, blood tests, fitness and specialist checks happen under one roof, in one visit.',
    },
    {
      title: 'Our mission',
      sub: 'More healthy years, measured.',
      text: 'A yearly, physician-read picture of your health, so you can see which way it is moving.',
    },
    {
      title: 'Our philosophy',
      sub: 'Your health, your horizon.',
      text: "We begin with your goals. We are clear about what each service can do (and what it can't), and we measure progress over years.",
    },
  ],
} as const;

/* ---------- FAQ ---------- */

export const faq = {
  title: 'Questions.',
  items: [
    {
      q: 'What is the Horizon Assessment?',
      a: 'A complete health assessment in about 150 minutes: imaging, heart and fitness testing, laboratory tests and specialist examinations, reviewed with you by a physician.',
    },
    {
      q: 'How is it different from a regular check-up?',
      a: 'Everything happens in one visit, under one roof. Your results are read together by a physician, not handed over as separate reports, and they stay in My Health so each year can be compared with the last.',
    },
    {
      q: 'Who reviews my results?',
      a: 'Every scan is read by a radiologist. Your physician brings all your results together and takes you through them before you leave.',
    },
    {
      q: 'When can I book?',
      a: 'Now, online. Choose a date from 14 December, when the centre opens, and pay at checkout.',
    },
    { q: 'Where is the centre?', a: 'Inorbit Mall Road, Madhapur, Hyderabad.' },
    {
      q: 'Can I give my blood sample at home?',
      a: 'Yes. Choose a morning home collection when you book, on your Horizon day or a day before it. A phlebotomist collects your sample at home, and the results join the same report.',
    },
    {
      q: 'Can I book for my family?',
      a: 'Yes. Add each person to one booking. Everyone gets their own place in the session and their own report.',
    },
    {
      q: 'When is my booking confirmed?',
      a: 'Once payment is verified, you receive your booking reference and preparation notes. Visits are confirmed at least 48 hours ahead.',
    },
    {
      q: 'What if a result takes longer?',
      a: 'It shows as pending in My Health. Your physician reviews it when it arrives and follows up with you.',
    },
    {
      q: "Who can see my child's report?",
      a: 'The parent or guardian named on the booking, in My Health.',
    },
  ],
} as const;

/* ---------- Closing call to action ---------- */

export const finalCta = {
  title: 'Start with your Horizon.',
  lead: `Choose your date and time online and pay once. From ${formatRupees(horizons.children.price)}.`,
  cta: { label: 'Book your Horizon', href: bookingLink.horizon() },
} as const;
