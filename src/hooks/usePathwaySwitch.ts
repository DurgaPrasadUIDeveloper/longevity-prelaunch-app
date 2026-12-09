'use client';

import { useLayoutEffect, type RefObject } from 'react';
import { useSiteScroll } from '@/hooks/useSiteScroll';

/** What the next Horizon page should do once it has rendered (set by the tab that was used). */
type Arrival =
  { kind: 'keep'; tabsTop: number; focusId?: string } | { kind: 'section'; focusId?: string };

let arrival: Arrival | null = null;

export interface PathwaySwitch {
  /** Call as a pathway tab navigates away: keep the tabs where they are, or (docked) go to the section start. */
  leave: (options: { docked: boolean; focusId?: string }) => void;
  /** A tab chosen from the docked bar shows its content from the start of the section. */
  toSectionStart: () => void;
}

/**
 * The static site swapped the pathway in place, so the page did not move when a tab was chosen. The tabs now link to
 * the three Horizon pages; this keeps that feel across the navigation: the new page's tabs land at the same height on
 * screen, or (from the docked phone bar) the page scrolls to the start of the section, and keyboard focus stays on
 * the chosen tab.
 */
export function usePathwaySwitch(
  tabsRef: RefObject<HTMLElement | null>,
  spacerRef: RefObject<HTMLElement | null>,
): PathwaySwitch {
  const { header } = useSiteScroll();

  const toSectionStart = () => {
    const spacer = spacerRef.current;
    if (!spacer) return;
    requestAnimationFrame(() => {
      const y = spacer.getBoundingClientRect().top + scrollY - 8;
      header.travel(y);
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      scrollTo({ top: y, behavior: reduced ? 'auto' : 'smooth' });
    });
  };

  useLayoutEffect(() => {
    const next = arrival;
    arrival = null;
    const tabs = tabsRef.current;
    if (!next || !tabs) return;
    if (next.kind === 'keep') scrollBy({ top: tabs.getBoundingClientRect().top - next.tabsTop });
    if (next.focusId) document.getElementById(next.focusId)?.focus({ preventScroll: true });
    if (next.kind === 'section') toSectionStart();
  });

  const leave: PathwaySwitch['leave'] = ({ docked, focusId }) => {
    const tabs = tabsRef.current;
    arrival = docked
      ? { kind: 'section', focusId }
      : { kind: 'keep', tabsTop: tabs ? tabs.getBoundingClientRect().top : 0, focusId };
  };
  return { leave, toSectionStart };
}
