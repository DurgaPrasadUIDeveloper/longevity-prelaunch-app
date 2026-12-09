'use client';

import { useEffect } from 'react';

/**
 * Header extras (static site: inline scripts after the header):
 * - `.has-bar` on the masthead once the hero has scrolled away under it (or past 40 px without a hero);
 * - the wordmark plays its hover animation once on load (600 ms in, back at 2.4 s), not with reduced motion.
 */
export function useHeaderBar(headerId: string, heroId?: string): void {
  useEffect(() => {
    const head = document.getElementById(headerId);
    if (!head) return;
    const hero = heroId ? document.getElementById(heroId) : null;
    let on: boolean | null = null;
    const check = () => {
      const v = hero ? hero.getBoundingClientRect().bottom <= head.offsetHeight : scrollY > 40;
      if (v === on) return;
      on = v;
      head.classList.toggle('has-bar', v);
    };
    addEventListener('scroll', check, { passive: true });
    addEventListener('resize', check);
    check();

    const logo = head.querySelector('.hdr-logo');
    const timers: number[] = [];
    if (logo && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      timers.push(window.setTimeout(() => logo.classList.add('wm-play'), 600));
      timers.push(window.setTimeout(() => logo.classList.remove('wm-play'), 2400));
    }
    return () => {
      removeEventListener('scroll', check);
      removeEventListener('resize', check);
      timers.forEach(clearTimeout);
    };
  }, [headerId, heroId]);
}
