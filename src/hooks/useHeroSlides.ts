'use client';

import { useEffect } from 'react';

const HOLD = 3600; // one photo's slot (ms)
const FADE = 1200; // the dissolve
const READY = 900; // how early the next photo is decoded

/**
 * The hero photo crossfade (static site: hero-slides-1119.js). Only the photo on screen and the one arriving are live
 * layers (.is-live/.is-shown); each is decoded just before its turn; the sequence rests while the hero is off screen
 * or the tab is hidden. Off with reduced motion (the first photo stays).
 */
export function useHeroSlides(heroId: string): void {
  useEffect(() => {
    const hero = document.getElementById(heroId);
    const slides = hero ? [...hero.querySelectorAll<HTMLImageElement>('.hero-film-media')] : [];
    if (!hero || slides.length < 2 || matchMedia('(prefers-reduced-motion: reduce)').matches)
      return;
    const root = document.documentElement;
    let cur = 0;
    let timer = 0;
    let tidy = 0;
    let onScreen = true;
    let running = false;
    const ready = (img: HTMLImageElement) => img.complete && img.naturalWidth > 0;
    const decode = (img: HTMLImageElement) => {
      if (ready(img)) img.decode().catch(() => {});
    };
    const flush = (el: HTMLElement) => void el.offsetWidth;

    slides.forEach((s, i) => {
      s.classList.toggle('is-live', i === 0);
      s.classList.toggle('is-shown', i === 0);
    });
    root.classList.add('hero-slides-js');

    const queue = (wait: number) => {
      clearTimeout(timer);
      const next = slides[(cur + 1) % slides.length];
      timer = window.setTimeout(
        () => {
          decode(next);
          timer = window.setTimeout(step, READY);
        },
        Math.max(0, wait - READY),
      );
    };
    function step() {
      const next = (cur + 1) % slides.length;
      const a = slides[cur];
      const b = slides[next];
      if (!ready(b)) {
        timer = window.setTimeout(step, 500);
        return;
      }
      clearTimeout(tidy);
      slides.forEach((s) => {
        if (s !== a && s !== b) s.classList.remove('is-live', 'is-shown');
      });
      if (next > cur) {
        b.classList.add('is-live');
        flush(b);
        b.classList.add('is-shown');
      } else {
        b.classList.add('is-instant', 'is-live', 'is-shown');
        flush(b);
        b.classList.remove('is-instant');
        a.classList.remove('is-shown');
      }
      tidy = window.setTimeout(() => a.classList.remove('is-live', 'is-shown'), FADE + 80);
      cur = next;
      queue(HOLD);
    }
    const sync = () => {
      const go = onScreen && !document.hidden;
      if (go === running) return;
      running = go;
      if (go) queue(HOLD - FADE);
      else clearTimeout(timer);
    };
    const io = new IntersectionObserver((entries) => {
      onScreen = entries[entries.length - 1].isIntersecting;
      sync();
    });
    io.observe(hero);
    document.addEventListener('visibilitychange', sync);
    sync();
    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', sync);
      clearTimeout(timer);
      clearTimeout(tidy);
      root.classList.remove('hero-slides-js');
      slides.forEach((s) => s.classList.remove('is-live', 'is-shown', 'is-instant'));
    };
  }, [heroId]);
}
