'use client';

import { useEffect, useState } from 'react';

const OTHER_CTAS = ".qs-more, .cf-register, .pg-cta, .fc-cta, main [id^='open-register']";

/**
 * Whether the phone "View the Horizon Assessment" bar should show (static site: home-assess-bar-1104.js): once the
 * hero has gone, not over the footer, not while the menu or a dialog is open, not while another booking button is
 * on screen, and not while scrolling down. (Desktop never shows it: CSS.)
 */
export function useAssessBar(heroId: string): boolean {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const hero = document.getElementById(heroId);
    const foot = document.querySelector('footer');
    if (!hero) return;
    let pastHero = false;
    let atFoot = false;
    let ticking = false;
    let down = false;
    let lastY = scrollY;
    const otherCtas = new Set<Element>();

    const sync = () => {
      const menu = document.getElementById('mobile-nav-panel') as HTMLDialogElement | null;
      const blocked =
        document.documentElement.classList.contains('menu-open') ||
        !!document.querySelector('dialog[open]:not(#mobile-nav-panel)') ||
        !!menu?.open;
      let ctaVisible = false;
      otherCtas.forEach((el) => {
        if (el.getClientRects().length && getComputedStyle(el).visibility !== 'hidden')
          ctaVisible = true;
      });
      setOn(pastHero && !atFoot && !blocked && !ctaVisible && !down);
    };
    const measure = () => {
      ticking = false;
      const y = scrollY;
      if (y > lastY + 6) down = true;
      else if (y < lastY - 6) down = false;
      if (Math.abs(y - lastY) > 6) lastY = y;
      pastHero = hero.getBoundingClientRect().bottom <= 0;
      atFoot = !!foot && foot.getBoundingClientRect().top < innerHeight;
      sync();
    };
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) otherCtas.add(e.target);
          else otherCtas.delete(e.target);
        });
        sync();
      },
      { rootMargin: '0px 0px -4% 0px' },
    );
    document.querySelectorAll(OTHER_CTAS).forEach((el) => {
      if (!hero.contains(el)) io.observe(el);
    });
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(measure);
      }
    };
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', measure);
    addEventListener('load', measure);
    const classes = new MutationObserver(sync);
    classes.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    const timers: number[] = [];
    const dialogs = [...document.querySelectorAll('dialog')].map((d) => {
      const mo = new MutationObserver(() => timers.push(window.setTimeout(measure, 60)));
      mo.observe(d, { attributes: true, attributeFilter: ['open'] });
      return mo;
    });
    measure();
    return () => {
      io.disconnect();
      classes.disconnect();
      dialogs.forEach((mo) => mo.disconnect());
      timers.forEach(clearTimeout);
      removeEventListener('scroll', onScroll);
      removeEventListener('resize', measure);
      removeEventListener('load', measure);
    };
  }, [heroId]);
  return on;
}
