'use client';

import { useEffect } from 'react';

const GLIDE_MS = 650;

/**
 * The My Health row of app screens (static site: myhealth-showcase.js): native touch scrolling, previous/next
 * buttons, arrow/Home/End keys, mouse drag, a quartic 650 ms glide between screens, the "01 / 06" counter and a
 * polite announcement once the row settles. Each phone mock-up is scaled to its frame (--app-scale = width / 440).
 */
export function useMyHealthCarousel(sectionId: string): void {
  useEffect(() => {
    const root = document.getElementById(sectionId);
    const track = root?.querySelector<HTMLElement>('.mh-track');
    const nav = root?.querySelector<HTMLElement>('.mh-nav');
    if (!root || !track || !nav) return;
    const cards = [...track.querySelectorAll<HTMLElement>('.mh-card')];
    const prev = nav.querySelector<HTMLButtonElement>('.mh-prev')!;
    const next = nav.querySelector<HTMLButtonElement>('.mh-next')!;
    const status = root.querySelector<HTMLElement>('.mh-status')!;
    const counter = root.querySelector<HTMLElement>('.mh-counter b')!;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let active = 0;
    let target = 0;
    let animation = 0;
    let syncFrame = 0;
    let drag: { x: number; left: number } | null = null;

    const step = () => cards[1].offsetLeft - cards[0].offsetLeft;
    const limit = () => Math.max(0, track.scrollWidth - track.clientWidth);
    const select = () => {
      const end = limit();
      active =
        end > 1 && track.scrollLeft >= end - 2
          ? cards.length - 1
          : Math.min(cards.length - 1, Math.round(track.scrollLeft / step()));
      cards.forEach((card, i) => card.classList.toggle('is-active', i === active));
      counter.textContent = String(active + 1).padStart(2, '0');
      prev.disabled = track.scrollLeft <= 1;
      next.disabled = track.scrollLeft >= end - 1;
    };
    const announce = () => {
      status.textContent = `${active + 1} of ${cards.length}: ${cards[active].querySelector('.mh-ct')?.textContent}`;
    };
    const cancel = () => {
      cancelAnimationFrame(animation);
      animation = 0;
      track.classList.remove('is-animating');
    };
    const go = (index: number) => {
      cancel();
      const from = track.scrollLeft;
      target = Math.max(0, Math.min(limit(), index * step()));
      if (reduced.matches || Math.abs(target - from) < 1) {
        track.scrollLeft = target;
        select();
        announce();
        return;
      }
      track.classList.add('is-animating');
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / GLIDE_MS);
        track.scrollLeft = from + (target - from) * (1 - Math.pow(1 - t, 4));
        select();
        if (t < 1) animation = requestAnimationFrame(tick);
        else {
          animation = 0;
          track.classList.remove('is-animating');
          select();
          announce();
        }
      };
      animation = requestAnimationFrame(tick);
    };
    const browse = (direction: 1 | -1) => {
      const x = animation ? target : track.scrollLeft;
      go(direction > 0 ? Math.floor((x + 1) / step()) + 1 : Math.ceil((x - 1) / step()) - 1);
    };

    const onNext = () => browse(1);
    const onPrev = () => browse(-1);
    const onKey = (e: KeyboardEvent) => {
      if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.key)) return;
      e.preventDefault();
      if (e.key === 'Home') go(0);
      else if (e.key === 'End') go(cards.length - 1);
      else browse(e.key === 'ArrowRight' ? 1 : -1);
    };
    const onScroll = () => {
      if (!syncFrame)
        syncFrame = requestAnimationFrame(() => {
          syncFrame = 0;
          select();
        });
    };
    const onScrollEnd = () => {
      select();
      announce();
    };
    const onDown = (e: PointerEvent) => {
      cancel();
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      drag = { x: e.clientX, left: track.scrollLeft };
      track.setPointerCapture(e.pointerId);
      track.classList.add('is-dragging');
    };
    const onMove = (e: PointerEvent) => {
      if (drag) track.scrollLeft = drag.left - (e.clientX - drag.x);
    };
    const finishDrag = () => {
      if (!drag) return;
      drag = null;
      track.classList.remove('is-dragging');
      go(
        track.scrollLeft >= limit() - step() / 2
          ? cards.length - 1
          : Math.round(track.scrollLeft / step()),
      );
    };
    const onReduced = () => {
      cancel();
      select();
      setCounterRunning(inView && !reduced.matches);
    };

    next.addEventListener('click', onNext);
    prev.addEventListener('click', onPrev);
    track.addEventListener('keydown', onKey);
    track.addEventListener('scroll', onScroll, { passive: true });
    track.addEventListener('scrollend', onScrollEnd);
    track.addEventListener('wheel', cancel, { passive: true });
    track.addEventListener('pointerdown', onDown);
    track.addEventListener('pointermove', onMove);
    track.addEventListener('pointerup', finishDrag);
    track.addEventListener('pointercancel', finishDrag);
    const ro = new ResizeObserver(() => {
      cancel();
      track.scrollLeft = Math.min(limit(), active * step());
      root.querySelectorAll<HTMLElement>('.mh-phone').forEach((phone) => {
        const display = phone.querySelector('.mh-display');
        if (display) phone.style.setProperty('--app-scale', String(display.clientWidth / 440));
      });
      select();
    });
    ro.observe(track);
    reduced.addEventListener('change', onReduced);
    select();

    // The report screen's counter animates only while the row is in view (the phones' drift is held still in CSS).
    let inView = false;
    const counters = [
      ...root.querySelectorAll<HTMLElement>('.mh-figma [data-node-id="6716:19235"]'),
    ];
    const setCounterRunning = (on: boolean) =>
      counters.forEach((node) => (node.style.animationPlayState = on ? 'running' : ''));
    const view = new IntersectionObserver(
      (entries) => {
        inView = entries[0].isIntersecting;
        setCounterRunning(inView && !reduced.matches);
      },
      { threshold: 0 },
    );
    view.observe(track);

    return () => {
      cancel();
      cancelAnimationFrame(syncFrame);
      next.removeEventListener('click', onNext);
      prev.removeEventListener('click', onPrev);
      track.removeEventListener('keydown', onKey);
      track.removeEventListener('scroll', onScroll);
      track.removeEventListener('scrollend', onScrollEnd);
      track.removeEventListener('wheel', cancel);
      track.removeEventListener('pointerdown', onDown);
      track.removeEventListener('pointermove', onMove);
      track.removeEventListener('pointerup', finishDrag);
      track.removeEventListener('pointercancel', finishDrag);
      reduced.removeEventListener('change', onReduced);
      ro.disconnect();
      view.disconnect();
    };
  }, [sectionId]);
}
