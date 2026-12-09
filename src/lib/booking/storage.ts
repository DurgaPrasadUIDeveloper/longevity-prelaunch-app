import type { Booking, Family, UploadedDoc, User } from '@/types/booking';

/*
 * Browser storage for the booking pages. The key names and shapes are the ones the static site used,
 * so carts, sign-in and bookings saved before the move keep working. The home and Horizon headers read
 * the visit count and sign-in state from the same keys.
 *
 * Every write goes through this module, which tells subscribers (the React components) to redraw.
 */
export const KEYS = {
  visit: 'yl-visit-v2',
  user: 'yl-user-v1',
  bookings: 'yl-bookings-v1',
  family: 'yl-family-v1',
  mhSeen: 'yl-mh-seen-v1',
  docs: 'yl-docs-v1',
  prep: 'yl-prep-v1',
  /** sessionStorage */
  coStep: 'yl-co-step',
  /** sessionStorage: health answers (sensitive; the real API should keep these server-side). */
  hq: 'yl-hq',
  /** sessionStorage: cross-app "Back to …" link. */
  back: 'yl-back-v1',
} as const;

type Area = 'local' | 'session';
const area = (a: Area): Storage | null =>
  typeof window === 'undefined'
    ? null
    : a === 'local'
      ? window.localStorage
      : window.sessionStorage;

/** Parsed JSON from storage, or the fallback when it is missing or unreadable. */
export function readJSON<T>(key: string, fallback: T, where: Area = 'local'): T {
  try {
    const raw = area(where)?.getItem(key);
    return (raw ? (JSON.parse(raw) as T | null) : null) || fallback;
  } catch {
    return fallback;
  }
}

const listeners = new Set<() => void>();
let version = 0;

/** Tell every subscriber that stored data changed. */
export function notify(): void {
  version++;
  listeners.forEach((f) => f());
}
export function subscribe(fn: () => void): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
export const getVersion = (): number => version;

export function writeJSON(key: string, value: unknown, where: Area = 'local'): void {
  area(where)?.setItem(key, JSON.stringify(value));
  notify();
}
export function removeKey(key: string, where: Area = 'local'): void {
  area(where)?.removeItem(key);
  notify();
}
export const readRaw = (key: string, where: Area = 'local'): string | null =>
  area(where)?.getItem(key) ?? null;
export function writeRaw(key: string, value: string, where: Area = 'local'): void {
  area(where)?.setItem(key, value);
}

/* ---- Signed-in guest and their bookings (front-end stand-in until the booking system is connected) ---- */

export const user = {
  get: (): User | null => readJSON<User | null>(KEYS.user, null),
  set: (u: User): void => writeJSON(KEYS.user, u),
  clear: (): void => removeKey(KEYS.user),
};

export const bookings = {
  all: (): Booking[] => readJSON<Booking[]>(KEYS.bookings, []),
  add(b: Booking): void {
    const a = bookings.all();
    a.unshift(b);
    writeJSON(KEYS.bookings, a);
  },
  save: (list: Booking[]): void => writeJSON(KEYS.bookings, list),
};

export const family = {
  get: (): Family => readJSON<Family>(KEYS.family, { dob: '', list: [] }),
  set: (f: Family): void => writeJSON(KEYS.family, f),
};

/** Report keys "ref:index" already opened in My Health. */
export const seenReports = {
  all: (): string[] => readJSON<string[]>(KEYS.mhSeen, []),
  add: (keys: string[]): void =>
    writeJSON(KEYS.mhSeen, [...new Set([...seenReports.all(), ...keys])]),
};

/** Previous reports the guest adds (stand-in: only the file name and size are kept). */
export const docs = {
  all: (): UploadedDoc[] => readJSON<UploadedDoc[]>(KEYS.docs, []),
  save: (l: UploadedDoc[]): void => writeJSON(KEYS.docs, l),
};

/** "Get ready" checklist ticks per booking reference. */
export const prepSeen = {
  all: (): Record<string, number[]> => readJSON<Record<string, number[]>>(KEYS.prep, {}),
  set: (o: Record<string, number[]>): void => writeJSON(KEYS.prep, o),
};

/* ---- Small readers for other pages' headers (home and Horizon) ---- */

/** Number of items in the visit (the header badge). */
export const readVisitCount = (): number => readJSON<unknown[]>(KEYS.visit, []).length;
/** Whether a guest is signed in on this device ("Sign in" becomes "Account"). */
export const readSignedIn = (): boolean => !!user.get()?.mobile;
