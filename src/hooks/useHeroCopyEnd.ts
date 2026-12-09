'use client';

import { useEffect } from 'react';

const PHONE = '(max-width: 767px)';

/**
 * Phones (static site: dd-hero-clear-1119.js): the Horizon hero photo starts just under the title and lead, whatever
 * the Horizon, font or line count. This measures where the visible copy ends and hands it to the CSS as
 * `--dd-copy-end` on the hero (removed on wider screens).
 */
export function useHeroCopyEnd(heroSelector: string): void {
  useEffect(() => {
    const hero = document.querySelector<HTMLElement>(heroSelector);
    const copy = hero?.querySelector('.dd-hero-grid');
    if (!hero || !copy) return;
    const phone = matchMedia(PHONE);
    let frame = 0;
    const measure = () => {
      frame = 0;
      if (!phone.matches) {
        hero.style.removeProperty('--dd-copy-end');
        return;
      }
      // The last visible line of the copy (the facts and price rows are hidden on phones).
      let end = 0;
      const top = hero.getBoundingClientRect().top;
      copy.querySelectorAll('h1, p, dl, .dd-lead').forEach((el) => {
        if (el.getClientRects().length && getComputedStyle(el).visibility !== 'hidden')
          end = Math.max(end, el.getBoundingClientRect().bottom - top);
      });
      if (end > 0) hero.style.setProperty('--dd-copy-end', `${Math.round(end)}px`);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    addEventListener('resize', schedule);
    addEventListener('load', schedule);
    phone.addEventListener('change', schedule);
    let live = true;
    document.fonts?.ready.then(() => live && schedule());
    const resize = new ResizeObserver(schedule);
    resize.observe(copy);
    measure();
    return () => {
      live = false;
      cancelAnimationFrame(frame);
      removeEventListener('resize', schedule);
      removeEventListener('load', schedule);
      phone.removeEventListener('change', schedule);
      resize.disconnect();
    };
  }, [heroSelector]);
}
