import { cardById } from '@/data/booking/cards';
import { devQs } from '@/data/booking/health-questions';
import { RULES } from '@/data/booking/rules';
import { therapyById } from '@/data/booking/therapies';
import type {
  AddonItem,
  AddressFields,
  Answers,
  CardItem,
  CartItem,
  HorizonItem,
  SessionItem,
} from '@/types/booking';
import { hzTaken, taken } from './availability';
import { cart } from './cart';
import { forable, normFor, noteSex, person, rule, screenOf } from './rules';
import { KEYS, family, readJSON, user, writeJSON } from './storage';
import {
  HZ_FREE,
  ageOn,
  colTxt,
  dayLabel,
  days,
  gone,
  hzWin,
  keyOf,
  label,
  mealTxt,
  times,
  todayIso,
} from './time';

/*
 * Checkout rules: what each step still needs, the suggested session times, the fasting sample, and what
 * is saved when the guest continues. Items are mutated in place and saved, as on the static site.
 */

export type DatedHorizon = HorizonItem & { day: string; m: number };
/** Health answers per person: '__me' or the guest's name. */
export type HealthAnswers = Record<string, Answers>;

export const hzs = (): HorizonItem[] =>
  cart.items.filter((i): i is HorizonItem => i.type === 'horizon');
export const labs = (): AddonItem[] => cart.items.filter((i): i is AddonItem => i.type === 'addon');
export const cardItem = (): CardItem | undefined =>
  cart.items.find((i): i is CardItem => i.type === 'card');
/** The default collection address of the signed-in guest. */
export const addr = (): Partial<AddressFields> => user.get()?.addr || {};

const dated = (h: HorizonItem): h is DatedHorizon => !!h.day && h.m != null;

/** Changes when something is added or removed, or a time moves (the details step is redrawn). */
export const sig = (): string =>
  cart.items
    .map((i) => `${i.type}${i.id}${'day' in i ? i.day : undefined}${'m' in i ? i.m : undefined}`)
    .join('|');

/** Health answers live in sessionStorage only (sensitive; the real API should keep them server-side). */
export const readHQ = (): HealthAnswers => readJSON<HealthAnswers>(KEYS.hq, {}, 'session');
export const saveHQ = (hq: HealthAnswers): void => writeJSON(KEYS.hq, hq, 'session');

/** What problems() and commitVisit() read: your name and email as saved, date of birth, answers. */
export const checkoutContext = (): CheckoutContext => ({
  name: user.get()?.name || '',
  email: user.get()?.email || '',
  myDob: family.get().dob,
  HQ: readHQ(),
});

/** Who an item is for, for display. */
export const whoOf = (it: CartItem, me: string): string =>
  it.guest || (it.pid === 'me' ? me || 'You' : 'Guest not chosen');

/** Who item i is for (and remember the gender a Horizon for Men / Women was picked for). */
export function assignTo(i: number, pid: string): void {
  const it = cart.items[i];
  if (!it) return;
  it.pid = pid;
  noteSex(it, pid);
}

/** More than one person in this visit. */
export const many0 = (): boolean =>
  new Set(cart.items.filter((i) => forable(i) && i.pid).map((i) => i.pid)).size > 1;

/** A Horizon with a place needs a home collection (unless at the lounge or skipped); tests always do. */
export const needAddr = (): boolean =>
  hzs().some((h) => h.day && h.place && !h.fast) || labs().length > 0;

/** Problems that belong to the Date and time step; everything else is about who is coming. */
export const isTime = (t: string): boolean =>
  /^Choose a (date|time|place|home collection window)|was just taken|collection address|fasting sample| has .+ at .+ and .+ at /.test(
    t,
  );

/* ---- Times ---- */

export interface TimedEntry {
  who?: string;
  name: string;
  day: string;
  m: number;
  dur: number;
  it: CartItem;
}

/** Everything with a day and time, for clash checks. */
export const timed = (): TimedEntry[] =>
  cart.items.flatMap((it) =>
    (it.type === 'horizon' || it.type === 'session' || it.type === 'series') &&
    it.day &&
    it.m != null
      ? [{ who: it.guest, name: it.name, day: it.day, m: it.m, dur: it.dur, it }]
      : [],
  );

/** The Horizon of the person a session is for (only their own Horizon limits their session times). */
export const ownHz = (it: CartItem): DatedHorizon | null =>
  (hzs().find((h) => dated(h) && h.pid && h.pid === it.pid) as DatedHorizon | undefined) || null;

/** The collection day of a Horizon's fasting sample (its own day unless an earlier one was chosen). */
export const colDayOf = (it: HorizonItem): string | null | undefined => it.colDay || it.day;

/** 30-minute home collection windows from 6:00 to 9:30 AM; on the Horizon day they end before arrival. */
export function colWins(
  it: DatedHorizon,
  cd: string | null | undefined,
): { t: number; off: boolean }[] {
  const same = (cd || it.day) === it.day;
  const now = new Date();
  const soon = (cd || it.day) === keyOf(now) ? now.getHours() * 60 + now.getMinutes() + 60 : -1;
  return [360, 390, 420, 450, 480, 510, 540]
    .filter((t) => !same || t + 30 <= 480 + it.m)
    .map((t) => ({ t, off: t <= soon }));
}

/** "Wed 16 Dec, 10:30 AM - 1:00 PM · place 2 · meal after your visit · home collection …" */
export function hzWhen(it: HorizonItem): string {
  if (!it.day || it.m == null) return it.when;
  const col =
    it.col != null
      ? ' · home collection ' +
        (it.colDay && it.colDay !== it.day ? dayLabel(it.colDay) + ', ' : '') +
        colTxt(it.col)
      : it.fast === 'lounge'
        ? ' · fasting sample at the lounge'
        : it.fast === 'skip'
          ? ' · fasting sample skipped'
          : '';
  return `${dayLabel(it.day)}, ${hzWin(it.m)}${it.place ? ' · place ' + it.place : ''}${it.meal ? ' · ' + mealTxt(it.m) : ''}${col}`;
}

interface SlotLike {
  pid?: string | null;
  unit?: string;
  type?: string;
  day: string;
  m: number;
  dur: number;
}

/**
 * First free time for a session: on the guest's own Horizon day from 90 minutes after arrival, else the
 * first open day. Skips taken slots, the same room booked in this visit, and the guest's own other times.
 */
function suggest(
  it: SessionItem,
  extra: SlotLike[],
): { day: string; m: number; dur: number } | null {
  const t = therapyById(it.id);
  if (!t) return null;
  const hz = ownHz(it);
  const mine: SlotLike[] = [...cart.slots().filter((x) => x !== it), ...extra];
  const ds = [
    ...new Set(
      [hz?.day, ...hzs().map((h) => h.day), ...days().map((d) => d.key)].filter(
        (d): d is string => !!d,
      ),
    ),
  ];
  for (const day of ds)
    for (const s of times(t)) {
      if (hz && hz.day === day && s.m < hz.m + HZ_FREE) continue;
      if (
        taken(t.id, day, s.m) ||
        gone(day, s.m) ||
        mine.some((x) => x.unit === it.unit && x.day === day && x.m === s.m)
      )
        continue;
      if (
        mine.some(
          (x) =>
            x.pid === it.pid &&
            x.day === day &&
            x.type !== 'horizon' &&
            s.m < x.m + (x.dur || 60) &&
            x.m < s.m + t.min,
        )
      )
        continue;
      return { day, m: s.m, dur: t.min };
    }
  return null;
}

/** A session waits for its guest's Horizon window before a time is suggested. */
export const hzWait = (it: CartItem): boolean =>
  it.type === 'session' && hzs().some((h) => !h.pid || (h.pid === it.pid && !(h.day && h.place)));

/**
 * Sessions get the first free time after their guest's Horizon window by themselves (auto); Change makes
 * it the guest's own pick. Re-placed every time, so they always fit. Returns the times signature.
 */
export function placeSessions(): string {
  const S = [...hzs(), ...cart.items.filter((i): i is SessionItem => i.type === 'session')];
  const extra: SlotLike[] = [];
  S.forEach((it) => {
    if (it.type === 'session' && it.auto) {
      it.day = null;
      it.m = null;
    }
  });
  S.forEach((it) => {
    if (it.type !== 'session' || it.day || hzWait(it)) return;
    const x = suggest(it, extra);
    if (!x) return;
    Object.assign(it, { day: x.day, m: x.m, auto: true });
    it.when = `${dayLabel(x.day)}, ${label(x.m)}`;
    extra.push({ pid: it.pid, unit: it.unit, ...x });
  });
  return JSON.stringify(S.map((it) => [it.day, it.m]));
}

/* ---- Health check ---- */

export interface HealthPerson {
  key: string;
  who: string;
  devs: string[];
  qs: string[];
}

export const keyFor = (it: CartItem, me: string): string =>
  !it.guest || it.guest === me ? '__me' : it.guest;
const devsOf = (it: CartItem): string[] =>
  it.type === 'session' || it.type === 'series' ? [it.id] : [];

/** Who has sessions with health questions, and which questions (one set per person). */
export function hqPeople(me: string): HealthPerson[] {
  const out: HealthPerson[] = [];
  cart.items.forEach((it) =>
    devsOf(it)
      .filter((d) => devQs[d])
      .forEach((d) => {
        const k = keyFor(it, me);
        let p = out.find((x) => x.key === k);
        if (!p) out.push((p = { key: k, who: k === '__me' ? me || 'You' : k, devs: [], qs: [] }));
        if (!p.devs.includes(d)) p.devs.push(d);
      }),
  );
  out.forEach((p) => (p.qs = [...new Set(p.devs.flatMap((d) => devQs[d]))]));
  return out;
}

/** Sessions the answers flag for the lounge doctor. */
export const flagged = (p: HealthPerson, HQ: HealthAnswers): string[] =>
  p.devs.filter((d) => ['review', 'high'].includes(screenOf(d, HQ[p.key])));

/* ---- Card members ---- */

/** The names on a card (what member prices are matched on) and its line. */
export function cardNames(c: CardItem, me: string): void {
  const k = cardById(c.id);
  c.holders = (c.holders || []).filter((id) => person(id));
  c.holderNames = c.holders.map((id) => {
    const p = person(id);
    return p?.me ? me || 'You' : p?.name || '';
  });
  c.when = c.holderNames.length
    ? `For ${c.holderNames.join(', ')} · one year`
    : `${k?.who || ''} · one year`;
}

/* ---- Problems ---- */

export interface CheckoutContext {
  /** Your name and email as typed. */
  name: string;
  email: string;
  /** Your date of birth as typed (or saved). */
  myDob: string;
  HQ: HealthAnswers;
}

/** Everything that would stop the booking, in plain words. */
export function problems({ name, email, myDob, HQ }: CheckoutContext): string[] {
  normFor();
  const out: string[] = [];
  const H = hzs();
  cart.items.forEach((it) => {
    if ((it.type === 'session' || it.type === 'horizon') && !it.day)
      out.push(
        `Choose a ${it.type === 'horizon' ? 'date, window and place' : 'time'} for ${it.name}${it.guest ? ' (' + it.guest + ')' : ''}.`,
      );
  });
  // A place someone else took while this guest was booking: only that Horizon's place is cleared.
  H.forEach((h) => {
    if (!dated(h) || !h.place) return;
    const dup = H.some(
      (x) =>
        x !== h &&
        x.day === h.day &&
        x.m === h.m &&
        x.place === h.place &&
        H.indexOf(x) < H.indexOf(h),
    );
    if (hzTaken(h.day, h.m).has(h.place) || dup) {
      out.push(
        `Place ${h.place} in the ${hzWin(h.m)} window on ${dayLabel(h.day)} was just taken. Choose another place for ${h.guest || h.name}.`,
      );
      delete h.place;
      h.when = hzWhen(h);
      cart.save();
      setTimeout(() => cart.emit());
    }
  });
  H.forEach((h) => {
    if (
      h.day &&
      !h.place &&
      !out.some((x) => x.includes('was just taken') && x.includes(h.guest || h.name))
    )
      out.push(`Choose a place for ${h.name}${h.guest ? ' (' + h.guest + ')' : ''}.`);
  });
  {
    const need = [
      ...new Set(
        H.filter(
          (it) =>
            it.day && it.col == null && !(it.fast === 'lounge' && it.m === 0) && it.fast !== 'skip',
        ).map((it) => it.day as string),
      ),
    ];
    need.forEach((d) =>
      out.push(
        `Choose a time for the fasting sample${need.length > 1 ? ' for the Horizon on ' + dayLabel(d) : ''}, or skip it.`,
      ),
    );
  }
  if (labs().some((x) => !x.labDay || x.labWin == null))
    out.push('Choose a home collection window for the advanced tests.');
  {
    const seen: Record<string, 1> = {};
    cart.items.forEach((it) => {
      if (!['session', 'addon'].includes(it.type) || !it.pid) return;
      const k = it.type + it.id + it.pid;
      if (seen[k])
        out.push(
          `${it.name} is listed twice for ${it.guest || 'you'}. Choose another guest or remove one.`,
        );
      seen[k] = 1;
    });
  }
  if (needAddr()) {
    const a = addr();
    if (!(a.flat || '').trim() || !(a.area || '').trim()) out.push('Add the collection address.');
    else if (!/^\d{6}$/.test((a.pin || '').trim()))
      out.push('Add a 6-digit PIN code for the collection address.');
  }
  {
    const c = cardItem();
    if (c && !(c.holders || []).length) out.push(`Choose who the ${c.name} is for.`);
  }
  if (!name.trim()) out.push('Add your full name.');
  if (!/\S+@\S+\.\S+/.test(email)) out.push('Add an email address for your confirmation.');
  // Who each one is for, and their age on the visit day.
  const F = cart.items.filter((it) => forable(it));
  F.forEach((it) => {
    if (!it.pid) out.push(`Choose who ${it.name} is for.`);
  });
  const today = todayIso();
  if (F.some((it) => it.pid === 'me' && rule(it))) {
    if (!myDob) out.push('Add your date of birth.');
    else if (myDob > today) out.push('Your date of birth is in the future.');
  }
  F.forEach((it) => {
    const p = person(it.pid);
    if (!p) return;
    const dob = p.me ? myDob : p.dob;
    const r = rule(it);
    if (!r || !dob || dob > today) return;
    const day = 'day' in it ? it.day : null;
    const a = ageOn(dob, day);
    if (a < r[0] || a > r[1])
      out.push(
        `${r[2]}. ${p.me ? 'You' : p.name} would be ${a}${day ? ' on ' + dayLabel(day) : ''}. Choose an eligible guest.`,
      );
  });
  const hzBy: Record<string, CartItem[]> = {};
  F.filter((it) => it.type === 'horizon' && it.pid).forEach((it) => {
    (hzBy[it.pid as string] = hzBy[it.pid as string] || []).push(it);
  });
  Object.values(hzBy).forEach((L) => {
    if (L.length > 1)
      out.push(
        `${L[0].guest || 'You'} has ${L.length} Horizons in this visit. Choose another guest for one of them.`,
      );
  });
  const P = hqPeople(name);
  P.forEach((p) => {
    const A = HQ[p.key] || {};
    const left = p.qs.filter((q) => !A[q]).length;
    if (left)
      out.push(`Answer the health questions${P.length > 1 ? ' for ' + p.who : ''} (${left} left).`);
  });
  // The same person cannot be in two places at once.
  const T = timed().map((t) => ({ ...t, who: t.it.pid || t.it.guest }));
  const seen = new Set<string>();
  const okLate = (a: TimedEntry, b: TimedEntry) => {
    const [h, o] = a.it.type === 'horizon' ? [a, b] : b.it.type === 'horizon' ? [b, a] : [];
    return !!h && !!o && o.it.type !== 'horizon' && o.m >= h.m + HZ_FREE;
  };
  T.forEach((a, x) =>
    T.forEach((b, y) => {
      if (
        y <= x ||
        a.who !== b.who ||
        a.day !== b.day ||
        !(a.m < b.m + b.dur && b.m < a.m + a.dur) ||
        okLate(a, b)
      )
        return;
      const k = a.name + b.name + a.day;
      if (seen.has(k)) return;
      seen.add(k);
      out.push(
        `${a.who} has ${a.name} at ${label(a.m)} and ${b.name} at ${label(b.m)} on ${dayLabel(a.day)}. Change a time, or choose who each one is for.`,
      );
    }),
  );
  return out;
}

/** The one-line summaries shown on the folded steps once they are done. */
export interface StepSummaries {
  who: string;
  when: string;
}

/**
 * Save what was chosen before moving on: your name and email, each session's health screen, who each item
 * is for (by name), the collection address on Horizons and tests, and the card's names.
 */
export function commitVisit({ name, email, HQ }: CheckoutContext): StepSummaries {
  user.set({ ...user.get(), mobile: user.get()?.mobile || '', name, email });
  const P = hqPeople(name); // before guests are filled in, so the keys match what was answered
  cart.items.forEach((it) => {
    const p = P.find((x) => x.key === keyFor(it, name));
    if (!p || !devQs[it.id]) return;
    it.screen = {
      id: it.id,
      state: screenOf(it.id, HQ[p.key]),
      answers: Object.fromEntries(devQs[it.id].map((q) => [q, (HQ[p.key] || {})[q]])),
    };
  });
  normFor();
  cart.items.forEach((it) => {
    const p = person(it.pid);
    if (!p) return;
    it.guest = p.me ? name : p.name;
    if (!p.me) it.guestDob = p.dob;
  });
  const a = addr();
  const line = [a.flat, a.area, a.pin]
    .map((x) => (x || '').trim())
    .filter(Boolean)
    .join(', ');
  cart.items.forEach((it) => {
    if (it.type === 'addon' && it.labWin != null) it.addr = line;
    if (it.type === 'horizon') {
      it.addr = line;
      it.when = hzWhen(it);
    }
  });
  const c = cardItem();
  if (c) cardNames(c, name);
  cart.emit();
  return {
    who: [
      ...new Set(
        cart.items
          .filter((i) => i.type !== 'card')
          .map((i) => i.guest)
          .filter(Boolean),
      ),
    ].join(', '),
    when: [...new Set(timed().map((t) => t.day))]
      .sort()
      .map((d) => dayLabel(d))
      .join(', '),
  };
}

/* ---- Confirmation ---- */

export interface DoneFact {
  term: string;
  text?: string;
  /** A day's visits: time and "name · guest". */
  visits?: { time: string; label: string }[];
}

/** What the confirmation page lists: each day's times, the fasting sample, tests, requests, card, paid. */
export function doneFacts(me: string): DoneFact[] {
  const facts: DoneFact[] = [];
  const T = timed()
    .slice()
    .sort((x, y) => (x.day + String(1e4 + x.m)).localeCompare(y.day + String(1e4 + y.m)));
  [...new Set(T.map((t) => t.day))].forEach((d) =>
    facts.push({
      term: dayLabel(d),
      visits: T.filter((t) => t.day === d).map((t) => ({
        time: t.it.type === 'horizon' ? hzWin(t.m) : label(t.m),
        label: `${t.name}${t.it.guest ? ' · ' + t.it.guest : ''}`,
      })),
    }),
  );
  const seen = new Set<string>();
  hzs().forEach((h) => {
    const k = [h.day, h.fast || '', h.col, h.colDay || ''].join('|');
    if (seen.has(k)) return;
    seen.add(k);
    const mm = /home collection (.+)$/.exec(h.when || '');
    if (h.fast === 'skip')
      facts.push({
        term: 'Fasting sample',
        text: 'Skipped. Those results will not be in your report.',
      });
    else if (h.fast === 'lounge')
      facts.push({ term: 'Fasting sample', text: 'At the lounge when you arrive' });
    else if (mm)
      facts.push({
        term: 'Home sample collection',
        text:
          (h.colDay && h.colDay !== h.day ? '' : dayLabel(h.day as string) + ', ') +
          mm[1] +
          (h.addr ? ' at ' + h.addr : '') +
          (many0() ? ' · for ' + whoOf(h, me) : ''),
      });
  });
  labs().forEach((t) =>
    facts.push({
      term: t.name,
      text:
        (t.when || 'Home collection') +
        (t.addr ? ' at ' + t.addr : '') +
        (many0() ? ' · for ' + whoOf(t, me) : '') +
        '. Mr Yoda confirms the exact time.',
    }),
  );
  cart.items
    .filter((i) => i.type === 'request')
    .forEach((r) =>
      facts.push({
        term: r.name,
        text: 'Consultation request. Our care team calls you to set a time.',
      }),
    );
  const c = cardItem();
  if (c) {
    const until = new Date(Date.now() + 365 * 864e5).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
    facts.push({
      term: c.name,
      text: `${(c.holderNames || []).length ? 'For ' + (c.holderNames || []).join(', ') + '. ' : ''}Valid until ${until}.`,
    });
  }
  return facts;
}

/** The confirmation sentence after "We have sent your …". */
export function doneNote(): { free: boolean; text: string } {
  const free = cart.total() === 0;
  const hasHz = cart.items.some((i) => i.type === 'horizon');
  const reqs = cart.items.some((i) => i.type === 'request');
  const myT = cart.items.some((i) => i.type === 'addon');
  const review = cart.items.some((i) => i.screen && ['review', 'high'].includes(i.screen.state));
  return {
    free,
    text:
      (reqs ? ' Our care team calls you about your requests to set a time.' : '') +
      (review
        ? ' The lounge doctor reviews your health answers before your session and may suggest another one.'
        : '') +
      (hasHz
        ? ' ' + RULES.fasting + ' Reception gives you your Horizon wristband when you arrive.'
        : '') +
      (myT
        ? ' Mr Yoda carries out your advanced tests. They also show in your Mr Yoda app under Orders when you sign in with the same mobile number.'
        : ''),
  };
}
