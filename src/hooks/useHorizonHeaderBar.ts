'use client';

import { useEffect } from 'react';

/**
 * Horizon pages' header (static site: site-header.js, second part). Once the hero's bottom has risen to 96 px (88 px
 * up to 759 px wide) the masthead turns into the light bar (`.has-bar.is-light`). The header height is published as
 * `--yl-header-height`, and as `--dd-nav-top` while the header shows (0 while html.hdr-hidden slides it away).
 */
export function useHorizonHeaderBar(headerId: string, heroSelector: string): void {
  useEffect(() => {
    const root = document.documentElement;
    const head = document.getElementById(headerId);
    if (!head) return;
    const measure = () => {
      const height = Math.ceil(head.getBoundingClientRect().height);
      root.style.setProperty('--yl-header-height', `${height}px`);
      root.style.setProperty(
        '--dd-nav-top',
        root.classList.contains('hdr-hidden') ? '0px' : `${height}px`,
      );
    };
    const update = () => {
      const hero = document.querySelector(heroSelector);
      // A fixed threshold avoids feedback between the two header heights.
      const threshold = innerWidth <= 759 ? 88 : 96;
      const pastHero = !!hero && hero.getBoundingClientRect().bottom <= threshold;
      head.classList.toggle('has-bar', pastHero);
      head.classList.toggle('is-light', pastHero);
      measure();
    };
    const resize = new ResizeObserver(measure);
    resize.observe(head);
    const classes = new MutationObserver(measure);
    classes.observe(root, { attributes: true, attributeFilter: ['class'] });
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    addEventListener('load', update);
    update();
    return () => {
      resize.disconnect();
      classes.disconnect();
      removeEventListener('scroll', update);
      removeEventListener('resize', update);
      removeEventListener('load', update);
    };
  }, [headerId, heroSelector]);
}
