'use client';

import { useEffect, useMemo, useRef } from 'react';

export interface HeaderControls {
  /** A section link is about to scroll the page to `toY`: the header steps aside for the trip and stays hidden on arrival. */
  travel: (toY?: number | null) => void;
  /** Bring the header back at once. */
  show: () => void;
}

const DOWN = 14; // px scrolled down (in one direction) before the header slides away
const UP = 0; // px scrolled up before it comes back
const TOP_ZONE = 80; // within one header height of the top it always shows

/**
 * Scroll-aware header (static site: inline script "YLHeader"): toggles html.hdr-hidden. Down by more than 14 px hides
 * the header, any scroll up shows it, near the top it always shows; not while the menu is open; focus moving into the
 * header shows it.
 */
export function useHeaderAutoHide(headerId: string): HeaderControls {
  const impl = useRef<HeaderControls | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    const head = document.getElementById(headerId);
    let lastY = scrollY;
    let acc = 0;
    let hidden = false;
    let ticking = false;
    let travelling = false;
    let wantHidden = false;
    let idle = 0;
    let maxT = 0;
    const set = (v: boolean) => {
      if (v === hidden) return;
      hidden = v;
      root.classList.toggle('hdr-hidden', v);
    };
    const check = () => {
      ticking = false;
      const y = scrollY;
      const dy = y - lastY;
      lastY = y;
      if (y <= TOP_ZONE) {
        acc = 0;
        set(false);
        return;
      }
      if (travelling || root.classList.contains('menu-open')) {
        acc = 0;
        return;
      }
      if (dy === 0) return;
      if (dy > 0 !== acc > 0) acc = 0;
      acc += dy;
      if (acc > DOWN) set(true);
      else if (acc < -UP) set(false);
    };
    const arrive = () => {
      travelling = false;
      clearTimeout(maxT);
      lastY = scrollY;
      acc = 0;
      set(scrollY > TOP_ZONE && wantHidden);
    };
    const onScroll = () => {
      if (travelling) {
        clearTimeout(idle);
        idle = window.setTimeout(arrive, 250);
      }
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(check);
      }
    };
    const onFocus = () => {
      set(false);
      acc = 0;
    };
    const travel = (toY?: number | null) => {
      // Travelling lasts until the scroll has settled (250 ms without scrolling); the first wait is longer because the
      // menu closes before the page starts to move. The 6 s cap only guards against a scroll that never ends.
      wantHidden = toY == null || toY > TOP_ZONE;
      travelling = true;
      set(wantHidden);
      clearTimeout(idle);
      idle = window.setTimeout(arrive, 1500);
      clearTimeout(maxT);
      maxT = window.setTimeout(arrive, 6000);
    };
    impl.current = { travel, show: onFocus };
    addEventListener('scroll', onScroll, { passive: true });
    head?.addEventListener('focusin', onFocus);
    check();
    return () => {
      removeEventListener('scroll', onScroll);
      head?.removeEventListener('focusin', onFocus);
      clearTimeout(idle);
      clearTimeout(maxT);
      impl.current = null;
      root.classList.remove('hdr-hidden');
    };
  }, [headerId]);

  return useMemo(
    () => ({
      travel: (toY?: number | null) => impl.current?.travel(toY),
      show: () => impl.current?.show(),
    }),
    [],
  );
}
