'use client';

import { useEffect } from 'react';

/**
 * Mouse devices: measures how far each Horizon card's copy sits lowered so only the title and tags show
 * (--hc-shift); CSS glides it up on hover. html.hc-ready turns that on. Re-measures on resize and once fonts load
 * (static site: horizon-cards-1117.js).
 */
export function useHorizonCardShift(selector: string): void {
  useEffect(() => {
    const cards = [...document.querySelectorAll<HTMLElement>(selector)];
    if (!cards.length || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const measure = () => {
      cards.forEach((card) => {
        const copy = card.querySelector<HTMLElement>('.qx-copy');
        const title = card.querySelector('.qx-copy h3');
        if (!copy || !title) return;
        const visible = [...copy.children].filter((el) => !el.matches('.qx-line, .qx-cta-label'));
        const last = visible[visible.length - 1] ?? title;
        const prev = copy.style.transform;
        copy.style.transform = 'none';
        const shift = Math.max(
          0,
          Math.round(copy.getBoundingClientRect().bottom - last.getBoundingClientRect().bottom),
        );
        copy.style.transform = prev;
        card.style.setProperty('--hc-shift', `${shift}px`);
      });
      document.documentElement.classList.add('hc-ready');
    };
    measure();
    addEventListener('resize', measure);
    let alive = true;
    document.fonts?.ready.then(() => alive && measure());
    return () => {
      alive = false;
      removeEventListener('resize', measure);
    };
  }, [selector]);
}
