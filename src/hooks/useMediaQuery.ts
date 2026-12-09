'use client';

import { useSyncExternalStore } from 'react';

/** Live result of a CSS media query. On the server (and during hydration) it is `serverValue`. */
export function useMediaQuery(query: string, serverValue = false): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const mq = matchMedia(query);
      mq.addEventListener('change', onChange);
      return () => mq.removeEventListener('change', onChange);
    },
    () => matchMedia(query).matches,
    () => serverValue,
  );
}

export const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

/** True when the visitor asked for reduced motion (read once, for effects that set themselves up on mount). */
export const prefersReducedMotion = (): boolean => matchMedia(REDUCED_MOTION).matches;
