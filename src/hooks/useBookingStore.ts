'use client';

import { useSyncExternalStore } from 'react';
import { cart } from '@/lib/booking/cart';
import { getVersion, subscribe } from '@/lib/booking/storage';

const clientSnapshot = () => {
  cart.load();
  return getVersion();
};
const serverSnapshot = () => -1;

/**
 * Subscribes a component to the browser-stored booking data (visit, user, family, bookings) and returns
 * whether it has been read yet. It is false on the server and during hydration, so stored values only
 * render after mount and the server HTML matches.
 */
export function useBookingStore(): boolean {
  return useSyncExternalStore(subscribe, clientSnapshot, serverSnapshot) >= 0;
}
