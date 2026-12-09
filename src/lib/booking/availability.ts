import { bookings } from './storage';

/*
 * Demo availability, deterministic so the page looks the same on every load. This is the stand-in for
 * the availability API: see lib/api/availability.ts (getSessionSlots, getHorizonPlaces).
 */

/** A session start already booked by someone else (hash of therapy, day and time). */
export function taken(tid: string, day: string, m: number): boolean {
  let s = 0;
  for (const c of tid + day + m) s = (s * 31 + c.charCodeAt(0)) % 997;
  return s % 5 === 0 || s % 7 === 0;
}

/** Places left (0 to 5) in a Horizon window, before this device's own bookings. */
export function hzLeft(day: string, m: number): number {
  let s = 0;
  for (const c of day + m) s = (s * 31 + c.charCodeAt(0)) % 997;
  return s % 6;
}

export interface OwnPlace {
  day: string | null;
  m: number | null;
  place?: number | null;
}

/**
 * Numbered Horizon places (1 to 6) taken in a window: a fixed demo set (6 minus hzLeft of them) plus any
 * place held by a booking saved on this device. `own` is a saved booking's place, left out.
 */
export function hzTaken(day: string, m: number, own?: OwnPlace): Set<number> {
  let s = 7;
  for (const c of day + ':' + m) s = (s * 31 + c.charCodeAt(0)) % 9973;
  const order = [1, 2, 3, 4, 5, 6]
    .map((p) => [p, (p * 37 + s) % 11] as const)
    .sort((a, b) => a[1] - b[1])
    .map((x) => x[0]);
  const t = new Set(order.slice(0, 6 - hzLeft(day, m)));
  bookings.all().forEach((b) =>
    b.items.forEach((i) => {
      if (i.type === 'horizon' && i.day === day && i.m === m && i.place) t.add(i.place);
    }),
  );
  if (own && own.day === day && own.m === m && own.place) t.delete(own.place);
  return t;
}
