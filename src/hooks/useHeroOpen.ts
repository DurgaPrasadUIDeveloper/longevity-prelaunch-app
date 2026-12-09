'use client';

import { useEffect } from 'react';

/**
 * Phones (static site: dd-hero-expand-1104.js): the hero photo starts as an inset card and opens to the full width
 * as it scrolls up, its corners easing to square. Scroll-linked `--dd-open` (0 to 1) on the photo; left alone on
 * wider screens and with reduced motion.
 */
export function useHeroOpen(sceneSelector: string): void {
  useEffect(() => {
    const fig = document.querySelector<HTMLElement>(sceneSelector);
    if (!fig) return;
    const phone = matchMedia('(max-width: 767px)');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let start = 0;
    let ticking = false;
    const draw = () => {
      ticking = false;
      if (!phone.matches || reduced.matches) {
        fig.style.removeProperty('--dd-open');
        return;
      }
      const top = start - scrollY;
      const to = Math.min(64, start * 0.2);
      const p = Math.max(0, Math.min(1, (start - top) / Math.max(1, start - to)));
      fig.style.setProperty('--dd-open', p.toFixed(3));
    };
    const measure = () => {
      fig.style.removeProperty('--dd-open');
      start = fig.getBoundingClientRect().top + scrollY;
      draw();
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(draw);
      }
    };
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', measure);
    addEventListener('load', measure);
    phone.addEventListener('change', measure);
    reduced.addEventListener('change', measure);
    measure();
    return () => {
      removeEventListener('scroll', onScroll);
      removeEventListener('resize', measure);
      removeEventListener('load', measure);
      phone.removeEventListener('change', measure);
      reduced.removeEventListener('change', measure);
      fig.style.removeProperty('--dd-open');
    };
  }, [sceneSelector]);
}
