'use client';

import { useEffect } from 'react';

/**
 * FAQ rows are native <details>; this only animates the height as a row opens or closes (0.4 s, Web Animations).
 * With reduced motion the native instant toggle is left alone (static site: faq.js).
 */
export function useFaqMotion(selector: string): void {
  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const offs: (() => void)[] = [];
    document.querySelectorAll<HTMLDetailsElement>(selector).forEach((item) => {
      const q = item.querySelector<HTMLElement>('.faq-q');
      if (!q) return;
      let anim: Animation | null = null;
      const onClick = (e: MouseEvent) => {
        if (reduced.matches) return;
        e.preventDefault();
        const start = item.offsetHeight;
        anim?.cancel();
        const opening = !item.open || item.dataset.closing === '1';
        if (opening) {
          item.dataset.closing = '';
          item.open = true;
        }
        const end = opening ? item.scrollHeight : q.offsetHeight;
        if (!opening) item.dataset.closing = '1';
        anim = item.animate(
          { height: [`${start}px`, `${end}px`] },
          { duration: 400, easing: 'cubic-bezier(.22, 1, .36, 1)' },
        );
        anim.onfinish = () => {
          anim = null;
          if (!opening) {
            item.open = false;
            item.dataset.closing = '';
          }
        };
        anim.oncancel = () => {
          anim = null;
        };
      };
      q.addEventListener('click', onClick);
      offs.push(() => q.removeEventListener('click', onClick));
    });
    return () => offs.forEach((off) => off());
  }, [selector]);
}
