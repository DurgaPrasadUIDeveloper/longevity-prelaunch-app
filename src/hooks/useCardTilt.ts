'use client';

import { useEffect } from 'react';

/**
 * Membership cards tilt toward the pointer and their shine follows it (as on the booking page). Mouse devices
 * without reduced motion only. `selector` finds the cards; each tilts while the pointer is over its link.
 */
export function useCardTilt(selector: string): void {
  useEffect(() => {
    if (!matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;
    const offs: (() => void)[] = [];
    document.querySelectorAll<HTMLElement>(selector).forEach((pc) => {
      const a = pc.closest('a');
      if (!a) return;
      const move = (e: MouseEvent) => {
        const r = pc.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = Math.max(-0.5, Math.min(0.5, (e.clientY - r.top) / r.height - 0.5));
        pc.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
        pc.style.setProperty('--sh', `${x * 120}%`);
      };
      const leave = () => {
        pc.style.transform = '';
        pc.style.setProperty('--sh', '-40%');
      };
      a.addEventListener('mousemove', move);
      a.addEventListener('mouseleave', leave);
      offs.push(() => {
        a.removeEventListener('mousemove', move);
        a.removeEventListener('mouseleave', leave);
      });
    });
    return () => offs.forEach((off) => off());
  }, [selector]);
}
