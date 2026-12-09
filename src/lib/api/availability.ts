/**
 * Availability: Horizon places and session slots per day, and holding a place.
 *
 * PLACEHOLDERS. Until the booking system exists, availability is the deterministic demo in
 * lib/booking/availability.ts (`taken`, `hzLeft`, `hzTaken`), so the pickers look the same on every load.
 */
import type { ApiResult } from '@/types/api';

export interface PlaceHold {
  day: string;
  /** Minutes after 08:00. */
  m: number;
  places: number[];
}

/**
 * Hold Horizon places while the guest finishes checkout.
 * TODO(api): reserve the places on the server (and release them when the visit changes). Today: nothing
 * is held; a place someone else takes shows up at checkout as "was just taken".
 */
export async function holdHorizonPlaces(hold: PlaceHold): Promise<ApiResult<PlaceHold>> {
  return { ok: true, data: hold };
}
