/** Title and description of every page, written once and turned into metadata by lib/metadata.ts. */
export interface PageMeta {
  path: string;
  title: string;
  description: string;
}

export const pages = {
  home: {
    path: '/',
    title: 'Yoda Longevity | Longevity Centre in Hyderabad',
    description:
      'Explore Horizon health assessments, personalised care and wellbeing programs at Yoda Longevity, opening in Madhapur, Hyderabad. Book your Horizon.',
  },
  horizonMen: {
    path: '/horizon-for-men',
    title: 'Horizon for Men | Yoda Longevity',
    description:
      'Horizon for Men at Yoda Longevity in Madhapur, Hyderabad: all nine areas, with a focus on prostate health. About 150 minutes.',
  },
  horizonWomen: {
    path: '/horizon-for-women',
    title: 'Horizon for Women | Yoda Longevity',
    description:
      'Horizon for Women at Yoda Longevity in Madhapur, Hyderabad: all nine areas, plus menstrual, menopausal and bone health, and mammography where appropriate. About 150 minutes.',
  },
  horizonKids: {
    path: '/horizon-for-kids',
    title: 'Horizon for Children | Yoda Longevity',
    description:
      'Horizon for Children at Yoda Longevity in Madhapur, Hyderabad: CogniLearn blood and genetic assessment with growth, posture, movement, vision, hearing and dental checks, ages 7 to 17.',
  },
  booking: {
    path: '/booking',
    title: 'Book your visit · Yoda Longevity',
    description:
      'Book at Yoda Longevity, Madhapur, Hyderabad: Horizon assessments, wellness sessions, treatments, membership cards and advanced tests.',
  },
  checkout: {
    path: '/booking/checkout',
    title: 'Checkout · Yoda Longevity',
    description:
      'Check out your Yoda Longevity visit: sign in, choose who each booking is for and pay.',
  },
  account: {
    path: '/booking/account',
    title: 'Account · Yoda Longevity',
    description: 'Your Yoda Longevity account: bookings, orders, reports, family and addresses.',
  },
  privacy: {
    path: '/privacy-policy',
    title: 'Privacy policy | Yoda Longevity',
    description: 'How we handle the information you share with Yoda Longevity.',
  },
  terms: {
    path: '/terms-of-use',
    title: 'Terms of use | Yoda Longevity',
    description: 'Using the Yoda Longevity website and registering your interest.',
  },
} satisfies Record<string, PageMeta>;

export type PageKey = keyof typeof pages;
