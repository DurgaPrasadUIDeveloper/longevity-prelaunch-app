import { routes } from '@/lib/routes';
import type { HorizonId } from '@/types/content';
import type { PathwayKey } from '@/types/horizon';

/** The static site's `?pathway=` value for each Horizon (the CSS still keys on it). */
export const pathwayKeys: Record<HorizonId, PathwayKey> = {
  men: 'male',
  women: 'female',
  children: 'junior',
};

/** Ids of the two station panels: Men and Women share one, Children has its own. */
export const ADULT_PANEL_ID = 'horizon-assessment-content';
export const JUNIOR_PANEL_ID = 'junior-assessment-content';

/** A station's panel id, which is also its address hash. */
export const stationPanelId = (id: string) => `station-${id}`;

const horizonIds = Object.keys(routes.horizon) as HorizonId[];

/** The Horizon whose route segment ("horizon-for-men") this is, if any. */
export function horizonForSegment(segment: string | null): HorizonId | null {
  return horizonIds.find((id) => routes.horizon[id] === `/${segment}`) ?? null;
}
