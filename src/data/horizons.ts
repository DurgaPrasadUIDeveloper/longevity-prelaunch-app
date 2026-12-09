import type { HorizonId } from '@/types/content';

/** One Horizon assessment. The single source of Horizon names and prices (home, Horizon pages and booking). */
export interface Horizon {
  id: HorizonId;
  /** Display name, e.g. "Horizon for Men". */
  name: string;
  /** The word after "Horizon for". */
  audience: string;
  /** Age range, shown before the focus areas on the booking page (children only). */
  ages?: string;
  /** Focus areas, shown as "Heart · Metabolic · …". */
  tags: readonly string[];
  /** Offer price in rupees. */
  price: number;
  /** Regular (list) price in rupees. */
  list: number;
}

export const horizons = {
  men: {
    id: 'men',
    name: 'Horizon for Men',
    audience: 'Men',
    tags: ['Heart', 'Metabolic', 'Prostate', 'Fitness'],
    price: 22500,
    list: 25000,
  },
  women: {
    id: 'women',
    name: 'Horizon for Women',
    audience: 'Women',
    tags: ['Hormones', 'Bone', 'Breast', 'Metabolic'],
    price: 22500,
    list: 25000,
  },
  children: {
    id: 'children',
    name: 'Horizon for Children',
    audience: 'Children',
    ages: 'Ages 7 to 17',
    tags: ['Growth', 'Vision', 'Hearing', 'Dental'],
    price: 18000,
    list: 20000,
  },
} as const satisfies Record<HorizonId, Horizon>;

/** The three Horizons in display order. */
export const horizonList: readonly Horizon[] = [horizons.men, horizons.women, horizons.children];

/** "₹22,500" (Indian digit grouping, no decimals). */
export function formatRupees(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}
