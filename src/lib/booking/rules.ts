import { QS, devQs } from '@/data/booking/health-questions';
import type {
  Address,
  Answers,
  CartItem,
  HorizonItem,
  Person,
  ScreenState,
  Sex,
  User,
} from '@/types/booking';
import { formatRupees } from '@/data/horizons';
import { cart } from './cart';
import { family, user } from './storage';
import { ageOn } from './time';

/*
 * Who each item is for, and who may have it: age on the visit day (Children 7 to 17, everything else
 * 18+), and gender for Horizon for Men / Women. Plus the saved home-collection addresses.
 */

/** You plus the family members saved with the account on this device. */
export function people(): Person[] {
  const u = user.get();
  const f = family.get();
  return [
    { id: 'me', name: u?.name || 'You', dob: f.dob || '', sex: f.meSex || '', me: true },
    ...f.list,
  ];
}
export const person = (pid: string | null | undefined): Person | null =>
  people().find((p) => p.id === pid) || null;

const ageOf = (p: Person | null): number | null => (p?.dob ? ageOn(p.dob) : null);
const isKid = (p: Person | null): boolean => {
  const a = ageOf(p);
  return a != null && a < 18;
};

/**
 * Why a person cannot be added to a membership card ('' when they can). The Family card (c-4) takes two
 * adults and two children aged 7 to 17; every card holds at most `size` people.
 */
export function cardBlock(
  cardId: string,
  chosen: (Person | null)[],
  size: number,
  p: Person,
): string {
  if (cardId === 'c-4') {
    const a = ageOf(p);
    if (a != null && a < 7) return 'Ages 7–17';
    const adults = chosen.filter((x) => !isKid(x)).length;
    if (isKid(p) ? chosen.length - adults >= 2 : adults >= 2)
      return isKid(p) ? 'Two children chosen' : 'Two adults chosen';
  }
  return chosen.length >= size ? 'Card is full' : '';
}

/** Horizon for Men / Women set the gender; nothing else does. */
export const sexFor = (it: CartItem | null | undefined): Sex | '' =>
  (it && it.type === 'horizon' && ({ men: 'm', women: 'f' } as const)[it.id as 'men' | 'women']) ||
  '';
export const sexLabel = (s: string | undefined): string =>
  ({ m: 'Male', f: 'Female' })[s as Sex] || '';

/** "Horizon for Men is for men" when the person's gender does not match. */
export function sexBad(
  it: CartItem | null | undefined,
  p: Partial<Person> | null | undefined,
): string {
  const s = sexFor(it);
  return s && p && p.sex && p.sex !== s && it
    ? `${it.name} is for ${s === 'm' ? 'men' : 'women'}`
    : '';
}

/** Remember who a Horizon for Men / Women was picked for, so next time it fills in by itself. */
export function noteSex(it: CartItem, pid: string | null | undefined): void {
  const sx = sexFor(it);
  if (!sx || !pid) return;
  const f = family.get();
  if (pid === 'me') {
    if (!f.meSex) f.meSex = sx;
  } else {
    const p = f.list.find((x) => x.id === pid);
    if (p && !p.sex) p.sex = sx;
  }
  family.set(f);
}

/** Items that are for a person (not cards or requests). */
export const forable = (it: CartItem): boolean => !['card', 'request'].includes(it.type);

/** [min age, max age, message] for an item, or null when it has no age rule. */
export function rule(it: CartItem): [number, number, string] | null {
  if (it.type === 'horizon')
    return it.id === 'children'
      ? [7, 17, `${it.name} is for ages 7 to 17`]
      : [18, 200, `${it.name} is for adults, 18 and over`];
  if (it.type === 'session' || it.type === 'series')
    return [18, 200, `${it.name.split(' · ')[0]} is for adults, 18 and over`];
  return null;
}

/** Why this person cannot have this item (age on the visit day, or gender), or ''. */
export function ineligible(it: CartItem, p: Partial<Person> | null): string {
  const r = rule(it);
  const day = 'day' in it ? it.day : null;
  const a = r && p && p.dob ? ageOn(p.dob, day) : null;
  return (a != null && r && (a < r[0] || a > r[1]) ? r[2] : '') || sexBad(it, p);
}

/** Can this person have this item? You without a date of birth count as an adult. */
export function fits(it: CartItem, p: Person | null): boolean {
  if (sexBad(it, p)) return false;
  const r = rule(it);
  if (!r || !p) return true;
  if (!p.dob) return p.me ? r[0] >= 18 : true;
  const a = ageOn(p.dob, 'day' in it ? it.day : null);
  return a >= r[0] && a <= r[1];
}

/**
 * Fill in who each item is for, so most families never have to choose: a Horizon goes to the only person
 * of the right age (and gender) who has no Horizon yet, Men / Women start with you; everything else
 * starts with you. Mutates the cart items (saved with the next emit), as on the static site.
 */
export function normFor(): void {
  const P = people();
  const used = new Set<string>();
  cart.items.forEach((it) => {
    if (it.pid && !person(it.pid)) it.pid = null;
    if (it.type === 'horizon' && it.pid) used.add(it.pid);
  });
  cart.items.forEach((it) => {
    if (!forable(it)) return;
    if (it.type === 'horizon' && !it.pid) {
      const sx = ({ men: 'm', women: 'f' } as Record<string, Sex>)[it.id];
      const F0 = family.get();
      const c = P.filter(
        (p) =>
          !used.has(p.id) &&
          fits(it, p) &&
          (it.id === 'children' ? !p.me : p.me ? !F0.meSex || F0.meSex === sx : p.sex === sx),
      );
      const pick = c.find((p) => p.me) || (c.length === 1 ? c[0] : null);
      it.pid = pick ? pick.id : null;
      if (pick) used.add(pick.id);
    } else if (it.pid === undefined) it.pid = 'me';
    const p = person(it.pid);
    it.guest = p ? (p.me ? user.get()?.name || '' : p.name) : '';
  });
}

/**
 * After a Horizon moves: the fasting sample stays on the Horizon day or an earlier day, and its window
 * must still end before arrival; "at the lounge" is only for the 8:00 window.
 */
export function colFix(it: HorizonItem): void {
  if (it.colDay && it.day && it.colDay >= it.day) {
    if (it.colDay > it.day) delete it.col;
    delete it.colDay;
  }
  if (it.col != null && !it.colDay && it.m != null && it.col + 30 > 480 + it.m) delete it.col;
  if (it.m !== 0 && it.fast === 'lounge') delete it.fast;
}

/* ---- Saved home-collection addresses (u.addr stays the default one) ---- */

export function addrs(): { list: Address[]; def: string | null } {
  const u: Partial<User> = user.get() || {};
  const a = u.addr || {};
  const has = a.flat || a.area || a.pin;
  const list: Address[] = Array.isArray(u.addrs)
    ? u.addrs.map((x) => ({ ...x }))
    : has
      ? [{ id: 'a1', label: 'Home', flat: '', area: '', pin: '' }]
      : [];
  const d = list.find((x) => x.id === u.addrDef) || list[0];
  if (d && has)
    Object.assign(
      d,
      { flat: a.flat || '', area: a.area || '', pin: a.pin || '' },
      a.lat ? { lat: a.lat, lng: a.lng } : {},
    );
  return { list, def: d ? d.id : null };
}

export function addrsSet(list: Address[], def: string | null): void {
  const d = list.find((x) => x.id === def) || list[0];
  user.set({
    ...(user.get() as User),
    addrs: list,
    addrDef: d ? d.id : null,
    addr: d
      ? { flat: d.flat, area: d.area, pin: d.pin, ...(d.lat ? { lat: d.lat, lng: d.lng } : {}) }
      : {},
  });
}

/** A complete address: flat, area and a 6-digit PIN. */
export const addrOk = (x: Partial<Address>): boolean =>
  !!(x.flat && x.area && /^\d{6}$/.test(x.pin || ''));

/** Google Maps link for a pinned address. */
export const mapLink = (a: { lat?: number; lng?: number } | null | undefined): string =>
  a && a.lat ? `https://www.google.com/maps?q=${a.lat},${a.lng}` : '';

/* ---- Health screen ---- */

/** ok | mild | review (moderate) | high | pending, for one session and a person's answers. */
export function screenOf(id: string, ans: Answers | undefined): ScreenState {
  const q = devQs[id] || [];
  if (!q.length) return 'ok';
  if (q.some((k) => !ans || !ans[k])) return 'pending';
  const A = ans as Answers;
  const flags = q.filter((k) => A[k] === 'yes' || A[k] === 'unsure');
  const hard = flags.filter((k) => QS[k][1] === 'defer' || QS[k][1] === id);
  if (hard.some((k) => A[k] === 'yes')) return 'high';
  if (flags.some((k) => A[k] === 'unsure' || QS[k][1] !== 'mild')) return 'review';
  return flags.length ? 'mild' : 'ok';
}

/** Initials for an avatar, e.g. "RK". */
export const initials = (n: string | undefined): string =>
  (
    String(n || '')
      .trim()
      .split(/\s+/)
      .map((w) => w[0])
      .join('')
      .slice(0, 2) || 'Y'
  ).toUpperCase();

/** "+91 98765 43210" spacing of a 10-digit number. */
export const spacedMobile = (m: string | undefined): string =>
  String(m).replace(/^(\d{5})(\d{5})$/, '$1 $2');

/** "₹22,500" */
export const inr = formatRupees;
