'use client';

import type { Horizon } from '@/data/horizons';
import { useBookingUI } from '@/hooks/useBookingUI';
import { cart, memberCard } from '@/lib/booking/cart';
import { HZ_MIN } from '@/lib/booking/time';
import type { AdvancedTest, MemberCardTier, RequestItem, Therapy } from '@/types/booking';

type RequestInput = Omit<RequestItem, 'type' | 'price'>;

/** Adding to the visit from the booking pages, each with the message it shows. */
export function useAddToVisit() {
  const { toast, closeSide } = useBookingUI();
  return {
    /** One tap adds a Horizon; who it is for, the time and the meal are set at checkout. */
    horizon(
      h: Horizon,
      meal = true,
      msg = `${h.name} added. Choose who it is for and the time at checkout.`,
    ) {
      cart.add({
        type: 'horizon',
        id: h.id,
        unit: 'horizon',
        name: h.name,
        price: h.price,
        day: null,
        m: null,
        dur: HZ_MIN,
        meal,
        when: 'Date and arrival time chosen at checkout',
      });
      toast(msg);
    },
    /** A session goes in without a time (chosen at checkout); adding it twice is for a second guest. */
    session(t: Therapy) {
      cart.add({
        type: 'session',
        id: t.id,
        unit: t.id,
        name: t.name,
        price: t.fee ?? 0,
        dur: t.min,
        day: null,
        m: null,
        when: 'Time chosen at checkout',
      });
      toast(`${t.name} added. Choose the time at checkout.`);
    },
    /** An advanced test, collected at home in a window chosen at checkout. */
    addon(t: AdvancedTest) {
      if (cart.items.some((i) => i.type === 'addon' && i.id === t.id)) {
        toast(`${t.name} is already in your visit`);
        return;
      }
      cart.add({ type: 'addon', id: t.id, name: t.name, price: t.price, when: 'Advanced test' });
      toast(`${t.name} added. Choose a home collection window at checkout.`);
    },
    /** A membership card (one per visit, and not while the guest already has one). */
    card(k: MemberCardTier) {
      const mc = memberCard();
      if (mc) {
        toast(`You already have the ${mc.name}, valid until ${mc.untilLabel}`);
        return;
      }
      if (cart.cardInCart()) {
        toast('Your visit already has a card');
        return;
      }
      cart.add({
        type: 'card',
        id: k.id,
        name: `${k.name} card`,
        price: k.price,
        when: `${k.who} · one year`,
      });
      toast(`${k.name} card added. Member prices now apply to sessions.`);
    },
    /** A request (treatment, enquiry): no charge at checkout; the care team calls. */
    request(it: RequestInput) {
      if (cart.items.some((i) => i.type === 'request' && i.id === it.id && i.opt === it.opt)) {
        toast(`${it.name} is already in your visit`);
        return;
      }
      cart.add({ type: 'request', price: 0, ...it });
      closeSide();
      toast(`${it.name} request added`);
    },
  };
}
