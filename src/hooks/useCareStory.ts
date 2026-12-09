'use client';

import { useEffect } from 'react';
import { careFrame, carePanelPosition, careTravel } from '@/lib/home/careScroll';

/**
 * The pinned Care story (static site: care-scroll-story.js). On tall enough screens, without reduced motion, the
 * section pins while the three panels take turns: the canvas grows to full width, each photo rises over the last and
 * its copy fades in. Phones run a stepped version (photo on top, tabs with one progress line). If any panel's copy
 * would not fit the pinned screen, the panels stay as normal stacked cards.
 */
export function useCareStory(sectionId: string): void {
  useEffect(() => {
    const section = document.getElementById(sectionId);
    const runway = section?.querySelector<HTMLElement>('.care-runway');
    const canvas = section?.querySelector<HTMLElement>('.care-canvas');
    const list = section?.querySelector('.cf-list');
    if (!section || !runway || !canvas || !list) return;
    const panels = [...list.children] as HTMLElement[];
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const desktop = matchMedia('(min-width:768px) and (min-height:640px)');
    const phone = matchMedia('(max-width:767px) and (min-height:560px)');
    const navs = panels.map((p) => p.querySelector<HTMLElement>('.care-story-nav')!);
    const figs = panels.map((p) => p.querySelector<HTMLElement>('.cf-fig') ?? p);
    const bodies = panels.map((p) => p.querySelector<HTMLElement>('.cf-body') ?? p);
    let enabled = false;
    let current = -1;
    let frame = 0;
    let gutter = 40;

    // A value is written only when it changes, on the element that uses it.
    let written = new WeakMap<HTMLElement, Record<string, string>>();
    const put = (el: HTMLElement, name: string, value: string) => {
      let m = written.get(el);
      if (!m) written.set(el, (m = {}));
      if (m[name] === value) return;
      m[name] = value;
      el.style.setProperty(name, value);
    };
    const top = () => runway.getBoundingClientRect().top + scrollY;

    const activate = (index: number) => {
      if (index === current) return;
      const focusInOld = current >= 0 && panels[current].contains(document.activeElement);
      current = index;
      section.dataset.careActive = String(index);
      panels.forEach((panel, i) => {
        panel.classList.toggle('care-current', i === index);
        panel.classList.toggle('care-past', i < index);
        panel.inert = enabled && i !== index;
        if (enabled && i !== index) panel.setAttribute('aria-hidden', 'true');
        else panel.removeAttribute('aria-hidden');
      });
      if (focusInOld) (navs[index].children[index] as HTMLElement).focus({ preventScroll: true });
    };

    const draw = () => {
      frame = 0;
      if (!enabled || document.hidden) return;
      const state = careFrame((scrollY - top()) / innerHeight, panels.length);
      const startScale = 1 - (2 * gutter) / innerWidth;
      const isPhone = section.classList.contains('care-is-phone');
      put(
        canvas,
        '--care-scale',
        isPhone ? '1' : String(startScale + (1 - startScale) * state.expansion),
      );
      put(canvas, '--care-radius', isPhone ? '0px' : `${(1 - state.expansion) * 40}px`);
      if (isPhone) {
        const run = runway.offsetHeight - innerHeight;
        const progress = String(Math.max(0, Math.min(1, run > 0 ? (scrollY - top()) / run : 0)));
        navs.forEach((nav) => put(nav, '--care-progress', progress));
        // Phones switch in steps: the photo wipes in and the copy fades in (CSS transitions).
        const a = state.active;
        panels.forEach((_, i) => {
          put(figs[i], '--care-image-y', i <= a ? '0%' : '100%');
          put(bodies[i], '--care-copy-opacity', i === a ? '1' : '0');
          put(bodies[i], '--care-copy-offset', '0px');
        });
        activate(a);
        return;
      }
      panels.forEach((_, i) => {
        put(figs[i], '--care-image-y', `${(1 - state.images[i]) * 100}%`);
        put(bodies[i], '--care-copy-opacity', String(state.opacity[i]));
        put(bodies[i], '--care-copy-offset', `${(1 - state.images[i]) * 18}px`);
      });
      activate(state.active);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const go = (index: number) => {
      if (!enabled) return;
      window.scrollTo({ top: top() + carePanelPosition(index) * innerHeight, behavior: 'instant' });
      draw();
    };
    const fromHash = () => {
      const index = panels.findIndex((p) => `#${p.id}` === location.hash);
      if (index >= 0 && enabled) go(index);
    };

    const configure = () => {
      const wasEnabled = enabled;
      written = new WeakMap();
      gutter = parseFloat(getComputedStyle(section).getPropertyValue('--site-gutter')) || 40;
      enabled = (desktop.matches || phone.matches) && !reduced.matches;
      section.classList.toggle('care-is-pinned', enabled);
      section.classList.toggle('care-is-phone', enabled && phone.matches);
      runway.style.setProperty(
        '--care-runway-height',
        `${innerHeight * (1 + careTravel(panels.length))}px`,
      );
      // Long copy, browser zoom or large fonts must never be clipped in a pinned screen.
      const fig = panels[0].querySelector('.cf-fig');
      const room = section.classList.contains('care-is-phone')
        ? innerHeight - (fig ? fig.getBoundingClientRect().height : innerHeight * 0.4) - 36
        : innerHeight - 128;
      if (enabled && bodies.some((b) => b.getBoundingClientRect().height > room)) {
        enabled = false;
        section.classList.remove('care-is-pinned', 'care-is-phone');
      }
      if (!enabled) reset();
      else {
        current = -1;
        draw();
        if (!wasEnabled) fromHash();
      }
    };
    const reset = () => {
      runway.style.removeProperty('--care-runway-height');
      panels.forEach((p) => {
        p.inert = false;
        p.removeAttribute('aria-hidden');
        p.classList.remove('care-current', 'care-past');
      });
      canvas.style.removeProperty('--care-scale');
      canvas.style.removeProperty('--care-radius');
      [...panels, ...figs, ...bodies].forEach((p) =>
        ['--care-image-y', '--care-copy-opacity', '--care-copy-offset'].forEach((v) =>
          p.style.removeProperty(v),
        ),
      );
      navs.forEach((nav) => nav.style.removeProperty('--care-progress'));
      delete section.dataset.careActive;
      current = -1;
    };

    // Tab buttons: jump to that panel.
    const navClicks = navs.flatMap((nav) =>
      [...nav.querySelectorAll('button')].map((button, index) => {
        const onClick = () => {
          go(index);
          (navs[index].children[index] as HTMLElement).focus({ preventScroll: true });
        };
        button.addEventListener('click', onClick);
        return () => button.removeEventListener('click', onClick);
      }),
    );
    // Same-page links to a panel (#longevity…) land on it.
    const onAnchor = (event: MouseEvent) => {
      if (!enabled || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = (event.target as Element).closest?.('a[href]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const url = new URL(anchor.href, location.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname) return;
      const index = panels.findIndex((p) => `#${p.id}` === url.hash);
      if (index < 0) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      history.pushState(null, '', url.hash);
      go(index);
    };

    addEventListener('scroll', schedule, { passive: true });
    addEventListener('resize', configure);
    reduced.addEventListener('change', configure);
    desktop.addEventListener('change', configure);
    phone.addEventListener('change', configure);
    document.addEventListener('visibilitychange', schedule);
    addEventListener('hashchange', fromHash);
    document.addEventListener('click', onAnchor, true);
    configure();
    let alive = true;
    document.fonts?.ready.then(() => alive && configure());

    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      removeEventListener('scroll', schedule);
      removeEventListener('resize', configure);
      reduced.removeEventListener('change', configure);
      desktop.removeEventListener('change', configure);
      phone.removeEventListener('change', configure);
      document.removeEventListener('visibilitychange', schedule);
      removeEventListener('hashchange', fromHash);
      document.removeEventListener('click', onAnchor, true);
      navClicks.forEach((off) => off());
      enabled = false;
      section.classList.remove('care-is-pinned', 'care-is-phone');
      reset();
    };
  }, [sectionId]);
}
