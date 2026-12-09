'use client';

import { useSyncExternalStore } from 'react';
import { readSignedIn, readVisitCount, subscribe } from '@/lib/booking/storage';

/** Redraw on this tab's booking writes, on other tabs' writes and when the page is shown again from the cache. */
function subscribeAll(onChange: () => void): () => void {
  const unsubscribe = subscribe(onChange);
  addEventListener('storage', onChange);
  addEventListener('pageshow', onChange);
  return () => {
    unsubscribe();
    removeEventListener('storage', onChange);
    removeEventListener('pageshow', onChange);
  };
}

/** Items in the visit (yl-visit-v2), for the header badge. 0 on the server and during hydration. */
export const useVisitCount = (): number =>
  useSyncExternalStore(subscribeAll, readVisitCount, () => 0);

/** Whether a guest is signed in on this device (yl-user-v1). False on the server and during hydration. */
export const useSignedIn = (): boolean =>
  useSyncExternalStore(subscribeAll, readSignedIn, () => false);
