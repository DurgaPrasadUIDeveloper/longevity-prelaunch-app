import { RULES } from './rules';

/** Account sections: '' is the overview (no hash). */
export type AccountSection =
  '' | 'bookings' | 'orders' | 'reports' | 'family' | 'addresses' | 'details';
export type JxIconName =
  | 'user'
  | 'cal'
  | 'bag'
  | 'doc'
  | 'ppl'
  | 'pin'
  | 'id'
  | 'help'
  | 'out'
  | 'arr'
  | 'ext'
  | 'dl'
  | 'down';

/** The account menu, in order. */
export const ACCOUNT_NAV: readonly { id: AccountSection; title: string; icon: JxIconName }[] = [
  { id: '', title: 'Overview', icon: 'user' },
  { id: 'bookings', title: 'Bookings', icon: 'cal' },
  { id: 'orders', title: 'Orders', icon: 'bag' },
  { id: 'reports', title: 'Reports', icon: 'doc' },
  { id: 'family', title: 'Family', icon: 'ppl' },
  { id: 'addresses', title: 'Addresses', icon: 'pin' },
  { id: 'details', title: 'Your details', icon: 'id' },
];

/** Each section's intro line (beside the photo, under the page title). */
export const SECTION_SUB: Record<Exclude<AccountSection, ''>, string> = {
  bookings: 'Your visits, how to get ready, and your results.',
  orders: 'Every order you place, with a receipt you can print.',
  reports: 'Horizon reports and test results for you and your family.',
  family:
    'The people you book for. They show up in “Book for” when you book, and each has their own bookings and reports.',
  addresses:
    'Where we collect samples at home before a Horizon. Home collection is in Hyderabad. Pin your building on the map so the collection team finds you first time.',
  details:
    'Used for your bookings, confirmations and reports. Gender and date of birth help us show the right Horizon for you.',
};

/** "Get ready" before a visit, in a booking's journey. */
export const PREP = {
  horizon: [
    'Bring a photo ID, a list of the medicines you take and any previous reports.',
    'Wear comfortable clothes and shoes for the fitness tests.',
    RULES.fasting,
  ],
  session: [
    'Wear comfortable clothes.',
    'Your care team checks each session suits you before it starts.',
  ],
  /** The overview's checklist for a session-only visit. */
  sessionNext: ['Wear comfortable clothes.', 'Arrive ten minutes early to check in at reception.'],
} as const;

/** The address names offered when saving an address. */
export const ADDRESS_LABELS = ['Home', 'Work', 'Other'] as const;

export const HELP = {
  tel: '+919135353535',
  phone: '+91 9135 353 535',
  email: 'info@yodalongevity.com',
} as const;
