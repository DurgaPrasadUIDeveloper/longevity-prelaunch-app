'use client';

import { useEffect, useRef, type RefObject } from 'react';

const PHONE = '(max-width: 767px)';

/**
 * Phones (static site: ht-tabs-dock-1104.js): while you read "Inside your assessment", the Men / Women / Children
 * tabs dock at the foot of the screen (above the booking bar) and return to their place outside the section. The
 * spacer keeps the tabs' height in the flow while they are docked; `#stations.ht-docked` does the docking, and
 * `--dd-booking-h` tells the CSS how tall the booking bar is. Returns whether the tabs are docked right now.
 */
export function usePhoneTabDock(
  tabsRef: RefObject<HTMLElement | null>,
  spacerRef: RefObject<HTMLElement | null>,
  sectionId: string,
): RefObject<boolean> {
  const docked = useRef(false);

  useEffect(() => {
    const tabs = tabsRef.current;
    const spacer = spacerRef.current;
    const section = document.getElementById(sectionId);
    if (!tabs || !spacer || !section) return;
    const phone = matchMedia(PHONE);
    const root = document.documentElement;
    let ticking = false;
    const draw = () => {
      ticking = false;
      const anchor = spacer.getBoundingClientRect();
      const end = section.getBoundingClientRect().bottom;
      const want = phone.matches && anchor.top < 0 && end > innerHeight * 0.55;
      if (want !== docked.current) {
        docked.current = want;
        spacer.style.height = want ? `${tabs.offsetHeight}px` : '';
        section.classList.toggle('ht-docked', want);
      }
      const booking = document.querySelector<HTMLElement>('.dd-booking');
      if (booking) root.style.setProperty('--dd-booking-h', `${booking.offsetHeight}px`);
    };
    const schedule = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(draw);
      }
    };
    addEventListener('scroll', schedule, { passive: true });
    addEventListener('resize', schedule);
    phone.addEventListener('change', schedule);
    draw();
    return () => {
      removeEventListener('scroll', schedule);
      removeEventListener('resize', schedule);
      phone.removeEventListener('change', schedule);
    };
  }, [tabsRef, spacerRef, sectionId]);

  return docked;
}
