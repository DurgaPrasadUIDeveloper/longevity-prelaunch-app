'use client';

import { useMemo, useRef } from 'react';

export interface ScrollLock {
  /** Stop the page scrolling (html overflow: hidden), remembering the previous inline value. */
  lock: () => void;
  /** Restore what lock() replaced. Safe to call when not locked. */
  unlock: () => void;
}

/** Page scroll lock for modal panels (menu, programme details). */
export function useScrollLock(): ScrollLock {
  const saved = useRef<string | null>(null);
  return useMemo(
    () => ({
      lock: () => {
        if (saved.current !== null) return;
        const root = document.documentElement;
        saved.current = root.style.overflow;
        root.style.overflow = 'hidden';
      },
      unlock: () => {
        if (saved.current === null) return;
        document.documentElement.style.overflow = saved.current;
        saved.current = null;
      },
    }),
    [],
  );
}
