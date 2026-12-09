/** Booking rules copy, external links and fixed facts used across the booking pages. */
export const RULES = {
  fasting:
    'Come fasting for your Horizon. If you eat before, some blood results will be missing from your report.',
  change: 'Change a time up to 24 hours before your visit.',
  cancel: 'Cancel up to 48 hours before for a full refund to the way you paid.',
  results: 'Test results follow the usual Mr Yoda report times.',
} as const;

/** My Health app (signed in with the same mobile number). */
export const MYHEALTH = 'https://mryoda-my-health.netlify.app/';
/** Mr Yoda app (test host, as on the static site). */
export const MRYODA = 'https://mryoda-test-details.netlify.app/';
/** Directions to the centre. */
export const MAP_URL =
  'https://maps.google.com/?q=Yoda+Longevity+Inorbit+Mall+Road+Madhapur+Hyderabad+500081';
/** My Health paths, by purpose. */
export const MH_PATHS = {
  home: '',
  reports: 'reports',
  results: 'my-health/bloodwork',
  horizon: 'my-health/longevity-roadmap',
  care: 'consultations',
} as const;

/** The booking page's Horizon card images (the same model photos as the Horizon pages). */
export const HORIZON_CARD_IMG = {
  men: '/assets/img/hands/model-men-1200.webp?v=4',
  women: '/assets/img/hands/model-women-1200.webp?v=4',
  children: '/assets/img/hands/model-children-1200.webp?v=4',
} as const;

/** The booking page tabs (the hash is the tab). */
export const TABS = [
  ['horizon', 'Horizon'],
  ['sessions', 'Wellness sessions'],
  ['clinical', 'Treatments'],
  ['membership', 'Membership'],
  ['tests', 'Advanced tests'],
] as const;
export type TabId = (typeof TABS)[number][0];
