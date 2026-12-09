'use client';

import { useEffect } from 'react';

/**
 * Pointing at (or focusing) a Care chip whose service has its own room photo swaps the panel photo to it
 * (static site: care-chip-swap-1118.js; CSS shows `.cf-alt[data-for=key]` while `fig[data-show=key]`).
 */
export function useCareChipSwap(sectionId: string): void {
  useEffect(() => {
    const offs: (() => void)[] = [];
    document.querySelectorAll(`#${sectionId} .cf-tile`).forEach((tile) => {
      const fig = tile.querySelector<HTMLElement>('.cf-fig');
      if (!fig || !fig.querySelector('.cf-alt')) return;
      tile.querySelectorAll<HTMLElement>('.cf-chip').forEach((chip) => {
        const key = chip.dataset.careService;
        const on = () => {
          if (fig.querySelector(`.cf-alt[data-for="${key}"]`)) fig.dataset.show = key;
          else delete fig.dataset.show;
        };
        const off = () => {
          delete fig.dataset.show;
        };
        chip.addEventListener('pointerenter', on);
        chip.addEventListener('focus', on);
        chip.addEventListener('pointerleave', off);
        chip.addEventListener('blur', off);
        offs.push(() => {
          chip.removeEventListener('pointerenter', on);
          chip.removeEventListener('focus', on);
          chip.removeEventListener('pointerleave', off);
          chip.removeEventListener('blur', off);
        });
      });
    });
    return () => offs.forEach((off) => off());
  }, [sectionId]);
}
