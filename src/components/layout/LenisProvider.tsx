'use client';

import { useEffect, useMemo, useRef, type ReactNode } from 'react';
import { useHeaderAutoHide } from '@/hooks/useHeaderAutoHide';
import { LenisContext, useCreateLenis } from '@/hooks/useLenis';
import { landY, makeScrollToY, SiteScrollContext, type SiteScroll } from '@/hooks/useSiteScroll';

interface LenisProviderProps {
  children: ReactNode;
  /** Id of the fixed header that slides away on scroll. */
  headerId?: string;
  /**
   * In-page links to a <section> glide to it (landing the heading under the header), update the address and move
   * focus to the section heading; a section in the address on arrival is landed the same way.
   */
  glideSections?: boolean;
  /** Lenis smooth scrolling (default). The Horizon pages scroll natively, as on the static site. */
  smooth?: boolean;
}

/**
 * The page's scroll layer: Lenis smooth scrolling (off with reduced motion), the auto-hiding header, section-link
 * landing, and the "glide shield" that keeps hover effects off while the page moves fast under a resting pointer.
 */
export function LenisProvider({
  children,
  headerId = 'masthead',
  glideSections = false,
  smooth = true,
}: LenisProviderProps) {
  const lenis = useCreateLenis(smooth);
  const header = useHeaderAutoHide(headerId);
  const shield = useRef<HTMLDivElement>(null);
  const value = useMemo<SiteScroll>(
    () => ({ lenis, header, scrollToY: makeScrollToY(lenis), landY }),
    [lenis, header],
  );

  // Gliding fast = hover effects off: an unseen full-screen layer takes the pointer while the page moves faster than
  // 0.3 px/ms (mouse and trackpad screens only); a click that lands on it is passed to what is underneath.
  useEffect(() => {
    const layer = shield.current;
    if (!lenis || !layer || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let off = 0;
    let on = false;
    let prevY = lenis.animatedScroll;
    let prevT = performance.now();
    const drop = () => {
      on = false;
      layer.style.display = 'none';
    };
    const pass = (e: MouseEvent) => {
      drop();
      const under = document.elementFromPoint(e.clientX, e.clientY);
      if (under instanceof HTMLElement && under !== layer) under.click();
    };
    const unsubscribe = lenis.on('scroll', (l) => {
      const now = performance.now();
      const speed = Math.abs(l.animatedScroll - prevY) / Math.max(1, now - prevT);
      prevY = l.animatedScroll;
      prevT = now;
      if (speed < 0.3) return;
      if (!on) {
        on = true;
        layer.style.display = 'block';
      }
      clearTimeout(off);
      off = window.setTimeout(drop, 120);
    });
    layer.addEventListener('click', pass);
    return () => {
      unsubscribe();
      layer.removeEventListener('click', pass);
      clearTimeout(off);
      drop();
    };
  }, [lenis]);

  // Section links glide instead of jumping (static site: section-glide-1104.js).
  useEffect(() => {
    if (!glideSections) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const sectionFor = (hash: string): HTMLElement | null => {
      let id: string;
      try {
        id = decodeURIComponent(hash.slice(1));
      } catch {
        return null;
      }
      const el = id ? document.getElementById(id) : null;
      return el && el.tagName === 'SECTION' && !el.closest('[hidden]') ? el : null;
    };
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
        return;
      const a = e.target instanceof Element ? e.target.closest('a[href^="#"]') : null;
      const href = a?.getAttribute('href') ?? '';
      if (!a || a.classList.contains('yl-skip') || href.length < 2) return;
      const section = sectionFor(href);
      if (!section) return;
      e.preventDefault();
      const y = landY(section);
      header.travel(y);
      value.scrollToY(y, { immediate: reduced.matches });
      history.pushState(null, '', href);
      const h = section.querySelector('h2');
      if (h) {
        if (!h.hasAttribute('tabindex')) h.setAttribute('tabindex', '-1');
        h.focus({ preventScroll: true });
      }
    };
    // Arriving with a section in the address (e.g. /#care from a Horizon page) lands the same way.
    let timer = 0;
    const landFromHash = () => {
      timer = window.setTimeout(() => {
        const section = sectionFor(location.hash);
        if (section) value.scrollToY(landY(section), { immediate: true });
      }, 80);
    };
    if (location.hash) {
      if (document.readyState === 'complete') landFromHash();
      else addEventListener('load', landFromHash, { once: true });
    }
    document.addEventListener('click', onClick);
    return () => {
      document.removeEventListener('click', onClick);
      removeEventListener('load', landFromHash);
      clearTimeout(timer);
    };
  }, [glideSections, header, value]);

  return (
    <LenisContext.Provider value={lenis}>
      <SiteScrollContext.Provider value={value}>
        {children}
        <div
          ref={shield}
          aria-hidden="true"
          style={{ position: 'fixed', inset: 0, zIndex: 2147483646, display: 'none' }}
        />
      </SiteScrollContext.Provider>
    </LenisContext.Provider>
  );
}
