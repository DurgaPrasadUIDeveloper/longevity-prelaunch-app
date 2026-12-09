'use client';

import { useEffect } from 'react';
import { useSiteScroll } from '@/hooks/useSiteScroll';

/**
 * The hero photos drift down and zoom in slightly as the page scrolls past them (static site: scroll-fb-1117.js).
 * Not on phones (CSS holds the photos still) and not with reduced motion.
 */
export function useHeroParallax(heroId: string): void {
  const { lenis } = useSiteScroll();
  useEffect(() => {
    const hero = document.getElementById(heroId);
    const medias = hero ? [...hero.querySelectorAll<HTMLElement>('.hero-film-media')] : [];
    if (!hero || !medias.length || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const phone = matchMedia('(max-width: 767px)');
    const clamp = (v: number) => Math.max(0, Math.min(1, v));
    let heroH = hero.offsetHeight || innerHeight;
    let last = '';
    const draw = (y: number) => {
      if (phone.matches) return;
      const p = clamp(y / heroH);
      const tf = `translate3d(0, ${(p * 9).toFixed(3)}%, 0) scale(${(1.1 + 0.1 * p).toFixed(4)})`;
      if (tf === last) return;
      last = tf;
      for (const m of medias) m.style.transform = tf;
    };
    const position = () => (lenis ? lenis.animatedScroll : scrollY);
    const remeasure = () => {
      heroH = hero.offsetHeight || innerHeight;
      last = '';
      draw(position());
    };
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        draw(scrollY);
      });
    };
    const onLenis = () => draw(position());
    if (lenis) lenis.on('scroll', onLenis);
    else addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', remeasure);
    const ro = new ResizeObserver(remeasure);
    ro.observe(hero);
    draw(position());
    return () => {
      if (lenis) lenis.off('scroll', onLenis);
      else removeEventListener('scroll', onScroll);
      removeEventListener('resize', remeasure);
      ro.disconnect();
      for (const m of medias) m.style.transform = '';
    };
  }, [heroId, lenis]);
}
