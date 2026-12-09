'use client';

import { useEffect } from 'react';

/**
 * Quiet entrance reveals (static site: polish-1117.js): every [data-rv] element (rendered with its --rv-i stagger)
 * gets .rv-in as it enters the view; html.rv-on turns the CSS on. Not with reduced motion, so content is never
 * hidden. A safety pass after 1.2 s shows anything already on screen.
 */
export function useQuietReveal(): void {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const items = [...document.querySelectorAll('[data-rv]')];
    if (!items.length) return;
    const root = document.documentElement;
    root.classList.add('rv-on');
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('rv-in');
            io.unobserve(e.target);
          }
        }),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
    );
    items.forEach((el) => io.observe(el));
    const safety = window.setTimeout(
      () =>
        items.forEach((el) => {
          if (el.getBoundingClientRect().top < innerHeight) el.classList.add('rv-in');
        }),
      1200,
    );
    return () => {
      io.disconnect();
      clearTimeout(safety);
      root.classList.remove('rv-on');
    };
  }, []);
}
