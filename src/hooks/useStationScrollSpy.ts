'use client';

import { useCallback, useEffect, useState, type RefObject } from 'react';

export interface StationScrollSpy {
  /** Index of the station being read. */
  current: number;
  /** Go to a station: write its hash, scroll it to the top, move focus to it. */
  go: (index: number) => void;
}

/**
 * The station rail (static site: diagnostics-selector.js). Every station stays on the page; scrolling marks the one
 * being read (`aria-current="location"`) and keeps it centred in the phone's horizontal rail. A station is "being
 * read" once its top passes 40 % of the screen height (or 24 px under a sticky rail below 1200 px). Rail links
 * write the address hash with replaceState and glide to the station.
 */
export function useStationScrollSpy(
  navRef: RefObject<HTMLElement | null>,
  panelIds: readonly string[],
): StationScrollSpy {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const nav = navRef.current;
    const rail = nav?.closest('.dd-station-toolbar');
    if (!nav || !rail) return;
    const panels = panelIds.map((id) => document.getElementById(id));
    let frame = 0;
    const update = () => {
      frame = 0;
      const railBottom =
        getComputedStyle(rail).position === 'sticky' && innerWidth < 1200
          ? rail.getBoundingClientRect().bottom
          : 0;
      const line = Math.max(innerHeight * 0.4, 36, railBottom + 24);
      let index = 0;
      panels.forEach((panel, i) => {
        if (panel && panel.getBoundingClientRect().top <= line) index = i;
      });
      setCurrent(index);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const selectHash = () => {
      const index = panelIds.findIndex((id) => `#${id}` === location.hash);
      if (index >= 0) setCurrent(index);
      else schedule();
    };
    selectHash();
    addEventListener('scroll', schedule, { passive: true });
    addEventListener('resize', schedule);
    addEventListener('hashchange', selectHash);
    addEventListener('popstate', selectHash);
    addEventListener('load', schedule);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('scroll', schedule);
      removeEventListener('resize', schedule);
      removeEventListener('hashchange', selectHash);
      removeEventListener('popstate', selectHash);
      removeEventListener('load', schedule);
    };
  }, [navRef, panelIds]);

  // Keep the current station visible in the compact phone rail without moving the page.
  useEffect(() => {
    const nav = navRef.current;
    const link = nav?.children[current];
    if (!nav || !(link instanceof HTMLElement) || nav.scrollWidth <= nav.clientWidth) return;
    nav.scrollTo({
      left: link.offsetLeft - nav.offsetLeft - (nav.clientWidth - link.offsetWidth) / 2,
      behavior: 'instant',
    });
  }, [navRef, current]);

  const go = useCallback(
    (index: number) => {
      const panel = document.getElementById(panelIds[index]);
      if (!panel) return;
      const url = new URL(location.href);
      url.hash = panel.id;
      history.replaceState(history.state, '', url);
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      panel.scrollIntoView({ block: 'start', behavior: reduced ? 'auto' : 'smooth' });
      panel.focus({ preventScroll: true });
      setCurrent(index);
    },
    [panelIds],
  );

  return { current, go };
}
