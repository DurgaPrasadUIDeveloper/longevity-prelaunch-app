import { MH_PATHS, MRYODA, MYHEALTH } from '@/data/booking/rules';
import type {
  Booking,
  CardItem,
  CartItem,
  HorizonItem,
  MemberCardTier,
  PaidItem,
  User,
} from '@/types/booking';
import { cart } from './cart';
import { colFix, person } from './rules';
import { HZ_MIN, clock, dayLabel, hzWin, label, mealTxt, sortKey, todayKey } from './time';
import { xappLink } from './xapp';

/*
 * The account page's view of saved bookings: their times, stage, reports and the Mr Yoda order status.
 * Lines are joined with "<br>" as on the static page (a changed time is saved that way); <Lines> draws them.
 */

/** ?stage=after shows every booking as after its visit (review only). */
export const forceAfter = (): boolean =>
  typeof window !== 'undefined' && new URLSearchParams(location.search).get('stage') === 'after';

export interface BookedTime {
  /** Item index in the booking. */
  key: string;
  obj: PaidItem & { day: string; m: number };
  name: string;
  /** Therapy id, or 'horizon'. */
  tid: string;
  dur: number;
  hz: boolean;
}

/** Everything in a booking with a date and time, in time order. */
export function timedOf(b: Booking): BookedTime[] {
  const out: BookedTime[] = [];
  b.items.forEach((it, i) => {
    if (!('day' in it) || !it.day || it.m == null) return;
    const hz = it.type === 'horizon';
    out.push({
      key: `${i}`,
      obj: it as BookedTime['obj'],
      name: it.name,
      tid: hz ? 'horizon' : it.id,
      dur: hz ? HZ_MIN : it.dur || 120,
      hz,
    });
  });
  return out.sort((a, c) => sortKey(a.obj).localeCompare(sortKey(c.obj)));
}

/** When a booked item is, as lines: the time, then the fasting sample for a Horizon. */
export function whenOf(o: { day: string; m: number }, it?: CartItem | null): string {
  if (!it || it.type !== 'horizon') return `${dayLabel(o.day)}, ${label(o.m)}`;
  const h: HorizonItem = it;
  const col =
    h.col != null
      ? `<br>Home sample collection ${h.colDay && h.colDay !== o.day ? dayLabel(h.colDay) + ', ' : ''}${clock(h.col)} - ${clock(h.col + 30)} AM${h.addr ? ' at ' + h.addr : ''}`
      : h.fast === 'lounge'
        ? '<br>Fasting sample at the lounge'
        : h.fast === 'skip'
          ? '<br>Fasting sample skipped'
          : h.addr
            ? '<br>Home sample collection: we call you to set a time before your Horizon'
            : '';
  return `${dayLabel(o.day)}, ${hzWin(o.m)}${h.place ? ' · place ' + h.place : ''}${h.meal ? ' · ' + mealTxt(o.m) : ''}${col}`;
}

/** A saved "when" as one line ("<br>" read as " · ", any other tag dropped). */
export const plain = (s: string | undefined): string =>
  String(s || '')
    .replace(/<br>/g, ' · ')
    .replace(/<[^>]+>/g, '');

export const isPast = (b: Booking): boolean => {
  const T = timedOf(b);
  return forceAfter() || (T.length > 0 && T[T.length - 1].obj.day < todayKey());
};
export const upcoming = (b: Booking): boolean => !b.cancelReq && !isPast(b);

/** Who a booked item is for: its person, or you when it carries your name (or none). */
export const pidOf = (it: CartItem, u: Partial<User>): string | null =>
  it.pid || (!it.guest || it.guest === u.name ? 'me' : null);

/** "1 item", "3 items". */
export const count = (k: number, one: string, many: string): string =>
  `${k} ${k === 1 ? one : many}`;

export const firstName = (n: string | undefined): string => {
  const w =
    String(n || '')
      .trim()
      .split(/\s+/)[0] || '';
  return w ? w[0].toUpperCase() + w.slice(1) : '';
};
export const andJoin = (a: string[]): string =>
  a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
export const WORDS = ['', 'one', 'two', 'three', 'four', 'five', 'six'];

/** A person's name as shown (you by your saved name). */
export const nameOf = (pid: string | null | undefined, me: string | undefined): string => {
  const p = person(pid);
  return p ? (p.me ? me || 'You' : p.name) : '';
};

/* ---- My Health and Mr Yoda ---- */

/** My Health page for a purpose; the booking reference goes along as ?ref=. */
export const mh = (to: keyof typeof MH_PATHS, ref?: string): string =>
  xappLink(MYHEALTH + MH_PATHS[to], ref);
export const mrYodaOrders = (ref: string): string => xappLink(MRYODA + 'account/orders', ref);

/** Mr Yoda order status (stand-in from the collection day until Mr Yoda's status webhooks are connected). */
export const MY_STEPS = [
  'Collection booked',
  'Sample collected',
  'At the lab',
  'Report ready',
] as const;
const MY_TURN = 28;
export interface MyStatus {
  i: number;
  d: string;
}
export function myStatus(it: CartItem, b: Booking, u: Partial<User>): MyStatus {
  const pid = pidOf(it, u);
  const hz =
    b.items.find((x) => x.type === 'horizon' && x.day && pidOf(x, u) === pid) ||
    b.items.find((x) => x.type === 'horizon' && x.day);
  const d = (it.type === 'addon' && it.labDay) || (hz && 'day' in hz && hz.day) || '';
  if (!d) return { i: 0, d: '' };
  const days = Math.round((Date.parse(todayKey()) - Date.parse(d)) / 864e5);
  return { i: forceAfter() ? 2 : days < 0 ? 0 : days === 0 ? 1 : days < MY_TURN ? 2 : 3, d };
}

export interface ReportRow {
  pid: string | null;
  key: string;
  ref: string;
  name: string;
  ready: boolean;
  st: [string, string];
  sub: string;
  my?: MyStatus;
}

/** Horizon reports and Mr Yoda test results in these bookings. */
export function reportsOf(mine: Booking[], u: Partial<User>): ReportRow[] {
  const out: ReportRow[] = [];
  mine.forEach(
    (b) =>
      !b.cancelReq &&
      b.items.forEach((it, idx) => {
        const pid = pidOf(it, u);
        const key = `${b.ref}:${idx}`;
        if (it.type === 'horizon' && it.day) {
          const ready = forceAfter() || it.day < todayKey();
          out.push({
            pid,
            key,
            ref: b.ref,
            name: `${it.name} report`,
            ready,
            st: ready ? ['Ready', 'ok'] : ['After your visit', ''],
            sub: ready
              ? `Visit on ${dayLabel(it.day)} · signed by your physician`
              : `Ready after your visit on ${dayLabel(it.day)}. Your physician takes you through it before you leave.`,
          });
        } else if (it.type === 'addon') {
          const s = myStatus(it, b, u);
          const ready = s.i === 3;
          out.push({
            pid,
            key,
            ref: b.ref,
            name: it.name,
            ready,
            my: s,
            st: [MY_STEPS[s.i], ready ? 'ok' : s.i ? 'warn' : ''],
            sub: ready
              ? 'Your physician follows up on the results.'
              : s.i === 2
                ? 'Results reach My Health when the lab finishes, in about 4 weeks.'
                : s.i === 1
                  ? 'Sample collected today. Results reach My Health in about 4 weeks.'
                  : s.d
                    ? `Sample collection on ${dayLabel(s.d)}. Results reach My Health in about 4 weeks.`
                    : 'Mr Yoda calls you to fix a collection time.',
          });
        }
      }),
  );
  return out;
}

export interface NextItem {
  b: Booking;
  t: BookedTime;
  it: PaidItem;
}
/** Every visit from today on, in time order. */
export function nextUp(mine: Booking[]): NextItem[] {
  const L: NextItem[] = [];
  mine.filter(upcoming).forEach((b) =>
    timedOf(b).forEach((t) => {
      if (t.obj.day >= todayKey()) L.push({ b, t, it: b.items[+t.key] });
    }),
  );
  return L.sort((x, y) => sortKey(x.t.obj).localeCompare(sortKey(y.t.obj)));
}

/** Order status for the Orders list and the overview. */
export const orderStatus = (b: Booking): [string, string] =>
  b.cancelReq
    ? ['Cancellation requested', 'warn']
    : isPast(b)
      ? ['Completed', '']
      : ['Confirmed', 'ok'];

/** Downloads a calendar file with every timed visit in the booking. */
export function downloadIcs(b: Booking): void {
  const pad = (n: number) => String(n).padStart(2, '0');
  const stamp = (day: string, m: number) =>
    day.replace(/-/g, '') + 'T' + pad(8 + Math.floor(m / 60)) + pad(m % 60) + '00';
  const ev = timedOf(b).map((t) =>
    [
      'BEGIN:VEVENT',
      `UID:${b.ref}-${t.key}@yodalongevity.com`,
      `DTSTAMP:${stamp(todayKey(), 0)}`,
      `DTSTART;TZID=Asia/Kolkata:${stamp(t.obj.day, t.obj.m)}`,
      `DTEND;TZID=Asia/Kolkata:${stamp(t.obj.day, t.obj.m + t.dur)}`,
      `SUMMARY:${t.name} · Yoda Longevity`,
      'LOCATION:Yoda Longevity, Inorbit Mall Road, Madhapur, Hyderabad 500081',
      `DESCRIPTION:Booking ${b.ref}`,
      'END:VEVENT',
    ].join('\r\n'),
  );
  const blob = new Blob(
    [
      [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//Yoda Longevity//Booking//EN',
        ...ev,
        'END:VCALENDAR',
      ].join('\r\n'),
    ],
    { type: 'text/calendar' },
  );
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `Yoda Longevity ${b.ref}.ics`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

/** Adds a card to the visit, in place of one already there. Returns whether one was swapped. */
export function putCardInVisit(k: MemberCardTier): boolean {
  const was = cart.items.find((i) => i.type === 'card');
  if (was) cart.items.splice(cart.items.indexOf(was), 1);
  cart.add({
    type: 'card',
    id: k.id,
    name: `${k.name} card`,
    price: k.price,
    when: `${k.who} · one year`,
  });
  return !!was;
}

/** Shows this item for the chosen person ('all' shows everything). */
export const forWho = (it: CartItem, u: Partial<User>, who: string): boolean =>
  who === 'all' || pidOf(it, u) === who;

/** A new time for a booked item (a Horizon keeps its own place out of "taken"). Saved by the caller. */
export function changeTime(b: Booking, key: string, day: string, m: number, place?: number): void {
  const it = b.items[+key];
  if (!it || !('day' in it)) return;
  Object.assign(it, { day, m }, place != null ? { place } : {});
  if (it.type === 'horizon') colFix(it);
  it.when = whenOf({ day, m }, it.type === 'horizon' ? it : null);
  b.changed = true;
}

/** Adds the chosen people to the card bought in these bookings. Returns false when there is none. */
export function addCardMembers(mine: Booking[], pick: string[], me: string | undefined): boolean {
  const c = mine.flatMap((b) => b.items).find((i): i is PaidItem & CardItem => i.type === 'card');
  if (!c) return false;
  c.holders = [...(c.holders || []), ...pick].filter((id) => person(id));
  c.holderNames = c.holders.map((id) => nameOf(id, me));
  c.when = `For ${c.holderNames.join(', ')} · one year`;
  return true;
}

/** Shows an account section (the hash is the section, so Back works). */
export const showSection = (sec: string): void => {
  location.hash = sec;
};

/** A new saved address's id. */
export const newAddressId = (): string => 'a' + Date.now().toString(36);
