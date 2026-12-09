import type { ClinGroup, ClinOption, Clinical } from '@/types/booking';

/*
 * Treatments (clinical programmes). Booked as a consultation request with no charge at checkout; the
 * clinician confirms suitability, plan and fee. Option price null = fee set at consultation.
 */
export const clinGroups: readonly ClinGroup[] = [
  {
    id: 'regen',
    name: 'Regenerative care',
    line: 'Weight management and body contouring, planned by a specialist.',
  },
  {
    id: 'hormone',
    name: 'Hormones and peptides',
    line: 'A specialist reviews symptoms, results and goals before any treatment.',
  },
  {
    id: 'skin',
    name: 'Skin and anti-ageing',
    line: 'A dermatologist assesses your skin and selects the treatment.',
  },
  {
    id: 'iv',
    name: 'IV care',
    line: 'Each infusion is prescribed for a medical need after assessment.',
  },
];

const F = (name: string, price: number | null, line: string): ClinOption => ({ name, price, line });

export const clinical: readonly Clinical[] = [
  {
    id: 'wt-ess',
    g: 'regen',
    name: 'Weight Essentials',
    line: 'An initial weight assessment, four doctor consultations and four injections if prescribed.',
    opts: [
      F(
        'Full programme',
        40000,
        'Initial assessment, 4 consultations and 4 prescribed injections of semaglutide or tirzepatide.',
      ),
      F('Single visit', 12500, 'One visit, as your clinician recommends.'),
    ],
  },
  {
    id: 'wt-iv',
    g: 'regen',
    name: 'Weight Essentials + IV',
    line: 'Weight Essentials with four nutrition follow-ups and up to four individually prescribed IVs.',
    opts: [
      F(
        'Full programme',
        75000,
        'Weight Essentials, 4 nutrition follow-ups and up to 4 doctor-selected IVs.',
      ),
      F('Single visit', 20000, 'One visit, as your clinician recommends.'),
    ],
  },
  {
    id: 'wt-contour',
    g: 'regen',
    name: 'Weight & Contour',
    line: 'Weight Essentials + IV with four body-contouring sessions (RF, or EMS with RF).',
    opts: [F('Full programme', 140000, 'Weight Essentials + IV and 4 body-contouring sessions.')],
  },
  {
    id: 'rf',
    g: 'regen',
    name: 'RF Contour',
    line: 'Radiofrequency body contouring for one assessed area.',
    opts: [F('4 sessions', 40000, 'One body area.'), F('1 session', 15000, 'One body area.')],
  },
  {
    id: 'ems',
    g: 'regen',
    name: 'EMS Contour',
    line: 'Body contouring using electrical muscle stimulation.',
    opts: [F('4 sessions', 60000, ''), F('1 session', 20000, '')],
  },
  {
    id: 'physio',
    g: 'regen',
    name: 'Physiotherapy',
    line: 'Added to a weight programme when your clinician recommends it.',
    opts: [F('Consultation', null, '')],
  },
  {
    id: 'home-inj',
    g: 'regen',
    name: 'Home visit for a prescribed injection',
    line: 'We give an injection already prescribed in your plan, at home.',
    opts: [F('Home visit', 1500, '')],
  },
  {
    id: 'hf-women',
    g: 'hormone',
    name: 'Women’s Hormone Focus',
    line: 'Symptoms, results and follow-up for concerns such as PCOS, thyroid changes or raised prolactin. Nutrition and skin care can be added.',
    opts: [F('Consultation', null, '')],
  },
  {
    id: 'hf-men',
    g: 'hormone',
    name: 'Men’s Hormone Focus',
    line: 'Symptoms, hormone results, your goals and follow-up with a specialist.',
    opts: [F('Consultation', null, '')],
  },
  {
    id: 'pf-weight',
    g: 'hormone',
    name: 'Peptide Focus for Weight',
    line: 'Eligibility, prescription and monitoring under the weight programmes.',
    opts: [F('Weight Essentials', 40000, ''), F('Weight Essentials + IV', 75000, '')],
  },
  {
    id: 'pf-hormone',
    g: 'hormone',
    name: 'Peptide Focus for Hormones',
    line: 'Specialist review for a diagnosed hormone disorder.',
    opts: [F('Consultation', null, '')],
  },
  {
    id: 'pf-hair',
    g: 'hormone',
    name: 'Peptide Focus for Hair',
    line: 'A scalp assessment to find the cause of hair loss and discuss care.',
    opts: [F('Consultation', null, '')],
  },
  {
    id: 'pf-skin',
    g: 'hormone',
    name: 'Peptide Focus for Skin',
    line: 'A skin assessment and optional topical care for fine lines.',
    opts: [F('Consultation', null, '')],
  },
  {
    id: 'skin-base',
    g: 'skin',
    name: 'Skin Baseline',
    line: 'A dermatologist consultation and Canfield facial imaging.',
    opts: [F('Assessment', 3500, '')],
  },
  {
    id: 'pico',
    g: 'skin',
    name: 'PICO Tone',
    line: 'PICO laser for pigmentation or uneven skin tone.',
    opts: [F('3 sessions', 39999, ''), F('1 session', 15000, '')],
  },
  {
    id: 'pico-duo',
    g: 'skin',
    name: 'PICO Tone Duo',
    line: 'Three PICO laser sessions and three IVs, after a dermatology review.',
    opts: [F('Programme', 29999, '')],
  },
  {
    id: 'pico-trio',
    g: 'skin',
    name: 'PICO Tone Trio',
    line: 'Three PICO laser sessions, three IVs and an injectable treatment such as a skin booster.',
    opts: [F('Programme', 45999, '')],
  },
  {
    id: 'fotona-duo',
    g: 'skin',
    name: 'Fotona Tone Duo',
    line: 'Three Fotona laser sessions with three IVs in total.',
    opts: [F('Programme', 65000, '')],
  },
  {
    id: 'acne',
    g: 'skin',
    name: 'Acne Focus',
    line: 'Dermatology assessment and treatment for active acne.',
    opts: [F('Consultation', null, '')],
  },
  {
    id: 'ink',
    g: 'skin',
    name: 'Ink Fade Laser',
    line: 'Laser tattoo removal for the assessed area.',
    opts: [F('3 sessions', 39999, ''), F('1 session', 15000, '')],
  },
  {
    id: 'iv-weight',
    g: 'iv',
    name: 'Weight Support IV',
    line: 'Four infusions within Weight Essentials + IV, each for a medical need.',
    opts: [F('With Weight Essentials + IV', 75000, '')],
  },
  {
    id: 'iv-hyd',
    g: 'iv',
    name: 'Hydration Essentials IV',
    line: 'An assessment of your fluid needs and whether IV fluids are right for you.',
    opts: [F('Consultation', null, '')],
  },
  {
    id: 'iv-nut',
    g: 'iv',
    name: 'Nutrient Essentials IV',
    line: 'A review of vitamin or mineral needs and whether an infusion is needed.',
    opts: [F('Consultation', null, '')],
  },
  {
    id: 'iv-iron',
    g: 'iv',
    name: 'Iron Infusion',
    line: 'For confirmed iron-deficiency anaemia, when IV iron is the right treatment.',
    opts: [F('Consultation', null, '')],
  },
  {
    id: 'iv-prenatal',
    g: 'iv',
    name: 'Prenatal IV Care',
    line: 'An obstetrician reviews antenatal results and the need for an infusion.',
    opts: [F('Consultation', null, '')],
  },
  {
    id: 'iv-nad',
    g: 'iv',
    name: 'NAD+ Infusion',
    line: 'An NAD+ infusion, discussed with your clinician first.',
    opts: [F('Consultation', null, '')],
  },
  {
    id: 'iv-skin3',
    g: 'iv',
    name: 'Skin Tone IV 3',
    line: 'A three-infusion pigmentation course, discussed with a dermatologist.',
    opts: [F('3 infusions', 25999, '')],
  },
  {
    id: 'iv-skin6',
    g: 'iv',
    name: 'Skin Tone IV 6',
    line: 'A six-infusion pigmentation course, discussed with a dermatologist.',
    opts: [F('6 infusions', 45999, '')],
  },
];

/** Lowest priced option ("From ₹x"), or null when every option is priced at consultation. */
export function fromOf(c: Clinical): number | null {
  const p = c.opts.map((o) => o.price).filter((x): x is number => x != null);
  return p.length ? Math.min(...p) : null;
}
