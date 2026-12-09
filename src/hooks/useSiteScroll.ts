'use client';

import type Lenis from 'lenis';
import { createContext, useContext } from 'react';
import type { HeaderControls } from '@/hooks/useHeaderAutoHide';

export interface ScrollToOptions {
  /** Jump without animation. */
  immediate?: boolean;
  /** "glide" = the 1.1 s quartic ease used by section links; "lerp" = Lenis's own easing (menu links). */
  ease?: 'glide' | 'lerp';
}

export interface SiteScroll {
  lenis: Lenis | null;
  header: HeaderControls;
  /** Scroll the page to `y`, through Lenis when it runs (smooth unless reduced motion). */
  scrollToY: (y: number, options?: ScrollToOptions) => void;
  /** Where a section link lands: the section heading 96 px (desktop) / 76 px (phone) under the top. */
  landY: (section: Element) => number;
}

/** Same landing for every section link, the menu and deep links (static site: YLLandY). */
export function landY(section: Element): number {
  const top = section.getBoundingClientRect().top + scrollY;
  const h = section.querySelector('h2, h1, h3');
  if (!h || !h.getClientRects().length) return Math.max(0, top);
  const gap = innerWidth < 768 ? 76 : 96;
  return Math.max(0, Math.max(top, h.getBoundingClientRect().top + scrollY - gap));
}

const quartOut = (t: number) => 1 - Math.pow(1 - t, 4);

/** Plain page scroll used when there is no Lenis instance. */
export function makeScrollToY(lenis: Lenis | null) {
  return (y: number, { immediate = false, ease = 'glide' }: ScrollToOptions = {}) => {
    if (lenis) {
      lenis.start();
      if (immediate) lenis.scrollTo(y, { immediate: true, force: true });
      else if (ease === 'glide')
        lenis.scrollTo(y, { duration: 1.1, easing: quartOut, force: true });
      else lenis.scrollTo(y, { force: true });
      return;
    }
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: y, behavior: immediate || reduced ? 'auto' : 'smooth' });
  };
}

export const SiteScrollContext = createContext<SiteScroll>({
  lenis: null,
  header: { travel: () => {}, show: () => {} },
  scrollToY: () => {},
  landY,
});

/** Lenis, the header controls and section landing (see SiteScrollProvider). */
export const useSiteScroll = (): SiteScroll => useContext(SiteScrollContext);
