import { cardById } from '@/data/booking/cards';
import type { CartItem, OwnedCard } from '@/types/booking';
import { KEYS, bookings, notify, readJSON, user } from './storage';
import { ARRIVALS, HZ_MIN, firstKey, gone } from './time';

/*
 * The visit (cart), kept in localStorage 'yl-visit-v2' so it follows the guest across pages and tabs.
 * Items are mutated in place by the booking UI and saved with emit(), exactly as on the static site.
 */

const YEAR = 365 * 864e5;

/** A card bought by the signed-in mobile number in the last year (read from bookings on this device). */
export function memberCard(): OwnedCard | null {
  const u = user.get();
  if (!u || !u.mobile) return null;
  for (const bk of bookings.all()) {
    if (bk.mobile !== u.mobile || Date.now() - new Date(bk.made).getTime() > YEAR) continue;
    const c = bk.items.find((i) => i.type === 'card');
    if (c && c.type === 'card') {
      const until = new Date(new Date(bk.made).getTime() + YEAR);
      return {
        until,
        untilLabel: until.toLocaleDateString('en-IN', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        }),
        ...c,
      };
    }
  }
  return null;
}

/** Packages were removed (5 Dec); a Horizon saved on the old 120-minute windows picks its window again. */
function migrate(raw: CartItem[]): CartItem[] {
  return raw
    .filter((i) => (i.type as string) !== 'package')
    .map((i) => {
      if (i.type === 'horizon') {
        i.dur = HZ_MIN;
        if (i.m != null && !(ARRIVALS as readonly number[]).includes(i.m)) {
          Object.assign(i, {
            day: null,
            m: null,
            place: null,
            when: 'Date and arrival time chosen at checkout',
          });
          delete i.col;
          delete i.colDay;
          delete i.fast;
        }
      }
      return i;
    });
}

export type TimedSlot = CartItem & { day: string; m: number; unit: string; dur: number };

const isSessionLike = (it: CartItem): boolean => it.type === 'session' || it.type === 'series';

class Cart {
  items: CartItem[] = [];
  private loaded = false;

  /** Reads the saved visit once, in the browser. */
  load(): void {
    if (this.loaded || typeof window === 'undefined') return;
    this.loaded = true;
    this.items = migrate(readJSON<CartItem[]>(KEYS.visit, []));
    // Another tab changed the visit: take its copy (as on the static site).
    window.addEventListener('storage', (e) => {
      if (e.key === KEYS.visit) {
        this.items = readJSON<CartItem[]>(KEYS.visit, []);
        notify();
      }
    });
  }

  add(it: CartItem): void {
    this.items.push(it);
    this.emit();
  }
  remove(i: number): void {
    this.items.splice(i, 1);
    this.emit();
  }
  clear(): void {
    this.items = [];
    this.emit();
  }
  /** Save without telling anyone (typed details that need no redraw). */
  save(): void {
    if (typeof window !== 'undefined') localStorage.setItem(KEYS.visit, JSON.stringify(this.items));
  }
  /** Save and redraw everything that shows the visit. */
  emit(): void {
    this.save();
    notify();
  }

  /** A card in this visit, or one the signed-in guest bought in the last year. */
  hasCard(): boolean {
    return this.cardInCart() || !!memberCard();
  }
  cardInCart(): boolean {
    return this.items.some((i) => i.type === 'card');
  }
  hasHorizon(): boolean {
    return this.items.some((i) => i.type === 'horizon');
  }
  /** Cardholders pay half the fee on wellness sessions, never on a Horizon. Requests carry no charge. */
  priceOf(it: CartItem): number {
    if (!this.covered(it)) return it.price;
    if (it.type === 'session') return Math.round(it.price / 2);
    return it.price;
  }
  /** The card in this visit (or bought earlier) and how many people it covers. */
  cardInfo(): { name: string; people: number } | null {
    const c = this.items.find((i) => i.type === 'card') || memberCard();
    if (!c) return null;
    return { name: c.name, people: cardById(c.id)?.people || 1 };
  }
  /** Who the member prices go to: the card's named members, else you first and then guests in order. */
  memberGuests(): string[] {
    const c = this.cardInfo();
    if (!c) return [];
    const ci = this.items.find((i) => i.type === 'card') || memberCard();
    if (ci && ci.type === 'card' && ci.holderNames && ci.holderNames.length)
      return ci.holderNames.slice();
    const me = (user.get()?.name || '').trim() || 'You';
    const order = [me];
    this.items.forEach((x) => {
      if (x.type !== 'session') return;
      const g = (x.guest || '').trim() || me;
      if (!order.includes(g)) order.push(g);
    });
    return order.slice(0, c.people);
  }
  covered(it: CartItem): boolean {
    if (it.type !== 'session' || !this.cardInfo()) return false;
    const me = (user.get()?.name || '').trim() || 'You';
    return this.memberGuests().includes((it.guest || '').trim() || me);
  }
  /** A session for someone the card does not cover. */
  notCovered(it: CartItem): boolean {
    return it.type === 'session' && !!this.cardInfo() && !this.covered(it);
  }
  requestsOnly(): boolean {
    return this.items.length > 0 && this.items.every((i) => i.type === 'request');
  }
  total(): number {
    return this.items.reduce((a, b) => a + this.priceOf(b), 0);
  }
  saved(): number {
    return this.items.reduce((a, b) => a + (b.price - this.priceOf(b)), 0);
  }
  /** Everything with a day and time. */
  slots(): TimedSlot[] {
    return this.items.filter(
      (i): i is TimedSlot =>
        (i.type === 'horizon' || isSessionLike(i)) && 'day' in i && !!i.day && i.m != null,
    );
  }
  /** Notes that stop checkout. atPay: every Horizon and session also needs a time. */
  issues(atPay = false): string[] {
    const out: string[] = [];
    if (atPay && this.items.some((i) => (i.type === 'session' || i.type === 'horizon') && !i.day))
      out.push('Choose a date and time for each Horizon and session.');
    if (this.slots().some((s) => s.day < firstKey() || gone(s.day, s.m)))
      out.push('Some times in your visit have passed. Choose new times for them.');
    return out;
  }
}

/** The one visit on this page. Empty on the server; loaded in the browser after hydration. */
export const cart = new Cart();
export type { Cart };

/**
 * The visit list's own state, shared by the cart sheet and the checkout summary: the line that was just
 * removed (offered as Undo) and the line whose time is being changed in place.
 */
export const cartList = {
  undo: null as { it: CartItem; i: number } | null,
  edit: null as number | null,
  setUndo(u: { it: CartItem; i: number } | null): void {
    this.undo = u;
    notify();
  },
  setEdit(i: number | null): void {
    this.edit = i;
    notify();
  },
  /** Stop changing a time (panels closed, cart reopened). */
  endEdit(): void {
    if (this.edit != null) this.setEdit(null);
  },
};
