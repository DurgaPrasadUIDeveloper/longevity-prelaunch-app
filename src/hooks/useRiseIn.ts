'use client';

import { useEffect } from 'react';

/**
 * Elements matching `selector` rise in once (.is-in) as they enter the view, 12% above the bottom edge
 * (static site: beyond-horizon.js and programs.js). With reduced motion they are shown at once.
 */
export function useRiseIn(selector: string): void {
  useEffect(() => {
    const els = document.querySelectorAll(selector);
    if (!els.length) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach((el) => el.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        });
      },
      { rootMargin: '0px 0px -12% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [selector]);
}
