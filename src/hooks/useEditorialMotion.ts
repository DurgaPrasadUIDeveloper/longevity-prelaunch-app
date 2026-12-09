'use client';

import { useEffect } from 'react';

const HEADINGS =
  '#care .cf-h,#care .cf-t,#programs .pg-h,#myhealth .mh-h,#about h2,#faq .faq-h,#final-cta .fc-h,#beyond .bh-h';
const ENTERING =
  '#care .cf-d,#care .cf-chips,#care .cf-register,#care .cf-intro,#programs .pg-intro,#myhealth .mh-lead,#about article,#faq .faq-item';

/**
 * Editorial motion (static site: home-editorial-motion.js). Headings (already split into word masks) and the
 * .neo-enter blocks get .is-revealed as they come into view; the Care photos drift and the closing section zooms
 * slightly with scroll; html.home-motion-enabled turns the CSS on (not with reduced motion). Also: arrow keys,
 * Home and End scroll the genetic add-on row.
 */
export function useEditorialMotion(): void {
  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const root = document.documentElement;
    const reveal = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-revealed');
          reveal.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0 },
    );
    const watch = (el: Element) => {
      if (el.getBoundingClientRect().top < innerHeight * 0.92) el.classList.add('is-revealed');
      else reveal.observe(el);
    };
    document.querySelectorAll(HEADINGS).forEach(watch);
    document.querySelectorAll(ENTERING).forEach(watch);
    const figures = [...document.querySelectorAll<HTMLElement>('#care .cf-fig')];
    figures.forEach(watch);

    const closing = document.getElementById('final-cta');
    const active = new Set<HTMLElement>();
    let frame = 0;
    const draw = () => {
      frame = 0;
      if (reduced.matches || document.hidden) return;
      active.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const progress = Math.max(
          0,
          Math.min(1, (innerHeight - rect.top) / (innerHeight + rect.height)),
        );
        if (el === closing)
          el.style.setProperty('--neo-close-scale', String(1.08 - 0.08 * progress));
        else
          el.style.setProperty(
            '--neo-image-y',
            `${(progress - 0.5) * (innerWidth < 768 ? 24 : 56)}px`,
          );
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const visibility = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const el = entry.target as HTMLElement;
        if (entry.isIntersecting) {
          active.add(el);
          el.setAttribute('data-parallax-active', '');
        } else {
          active.delete(el);
          el.removeAttribute('data-parallax-active');
        }
      });
      schedule();
    });
    [...figures, closing].forEach((el) => el && visibility.observe(el));
    addEventListener('scroll', schedule, { passive: true });
    addEventListener('resize', schedule);
    document.addEventListener('visibilitychange', schedule);
    const syncMotion = () => {
      root.classList.toggle('home-motion-enabled', !reduced.matches);
      schedule();
    };
    reduced.addEventListener('change', syncMotion);
    syncMotion();

    const rail = document.querySelector<HTMLElement>('#beyond .bh-list-8');
    const onRailKey = (event: KeyboardEvent) => {
      if (
        !rail ||
        event.target !== rail ||
        !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)
      )
        return;
      event.preventDefault();
      const first = rail.firstElementChild;
      if (!first) return;
      const step =
        first.getBoundingClientRect().width + parseFloat(getComputedStyle(rail).columnGap);
      const left =
        event.key === 'Home'
          ? 0
          : event.key === 'End'
            ? rail.scrollWidth
            : rail.scrollLeft + (event.key === 'ArrowRight' ? step : -step);
      rail.scrollTo({ left, behavior: reduced.matches ? 'instant' : 'smooth' });
    };
    rail?.addEventListener('keydown', onRailKey);

    return () => {
      reveal.disconnect();
      visibility.disconnect();
      cancelAnimationFrame(frame);
      removeEventListener('scroll', schedule);
      removeEventListener('resize', schedule);
      document.removeEventListener('visibilitychange', schedule);
      reduced.removeEventListener('change', syncMotion);
      rail?.removeEventListener('keydown', onRailKey);
      root.classList.remove('home-motion-enabled');
    };
  }, []);
}
