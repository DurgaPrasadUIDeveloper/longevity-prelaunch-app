import type { HorizonId } from '@/types/content';

/** Every internal route of the app, written once. Links use these instead of string literals. */
export const routes = {
  home: '/',
  horizon: {
    men: '/horizon-for-men',
    women: '/horizon-for-women',
    children: '/horizon-for-kids',
  } satisfies Record<HorizonId, string>,
  booking: '/booking',
  checkout: '/booking/checkout',
  account: '/booking/account',
  privacy: '/privacy-policy',
  terms: '/terms-of-use',
} as const;

/** Booking-page deep links (the booking page reads the hash, and ?h= for the Horizon drawer). */
export const bookingLink = {
  /** "Assessment" / "Book your Horizon" (was /booking/assessment.html). */
  horizon: (h?: HorizonId) => `${routes.booking}${h ? `?h=${h}` : ''}#horizon`,
  /** "Longevity" (was /booking/longevity.html). */
  sessions: (item?: string) => `${routes.booking}#sessions${item ? `/${item}` : ''}`,
  clinical: (item?: string) => `${routes.booking}#clinical${item ? `/${item}` : ''}`,
  membership: () => `${routes.booking}#membership`,
  tests: () => `${routes.booking}#tests`,
} as const;

/** Home-page section anchors, reachable from other pages. */
export const homeAnchor = (id: string) => `${routes.home}#${id}`;
