'use client';

import { useSelectedLayoutSegment } from 'next/navigation';
import { horizonForSegment } from '@/lib/horizon';
import type { HorizonId } from '@/types/content';

/**
 * The Horizon of the current page, read from the route segment under the Horizon root layout (for <body>, which stays
 * mounted while the pathway tabs move between the three pages). Only meaningful in that layout; works in SSR too.
 */
export function useHorizonId(): HorizonId | null {
  return horizonForSegment(useSelectedLayoutSegment());
}
