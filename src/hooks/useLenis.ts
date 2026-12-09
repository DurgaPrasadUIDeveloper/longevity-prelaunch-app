'use client';

import Lenis from 'lenis';
import { createContext, useContext, useEffect, useState } from 'react';
import { prefersReducedMotion } from '@/hooks/useMediaQuery';

/** The page's Lenis instance, or null with reduced motion (native scrolling) and before mount. */
export const LenisContext = createContext<Lenis | null>(null);

/** The shared Lenis instance (see LenisProvider). */
export const useLenis = (): Lenis | null => useContext(LenisContext);

/**
 * Creates the smooth scroll (static site: scroll-fb-1117.js) once, unless the visitor prefers reduced motion:
 * lerp .11, smooth wheel, no anchor handling, driven by its own animation frame loop. It stops while any
 * <dialog> is open and re-measures when the page size changes. `enabled: false` (the Horizon pages, which never had
 * smooth scrolling) keeps native scrolling.
 */
export function useCreateLenis(enabled = true): Lenis | null {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    if (!enabled || prefersReducedMotion()) return;
    const instance = new Lenis({
      lerp: 0.11,
      smoothWheel: true,
      wheelMultiplier: 1,
      anchors: false,
      autoRaf: false,
    });
    let frame = requestAnimationFrame(function raf(t) {
      instance.raf(t);
      frame = requestAnimationFrame(raf);
    });
    const sync = () => {
      if (document.querySelector('dialog[open]')) instance.stop();
      else instance.start();
    };
    const dialogs = new MutationObserver(sync);
    dialogs.observe(document.body, { subtree: true, attributes: true, attributeFilter: ['open'] });
    const resize = new ResizeObserver(() => instance.resize());
    resize.observe(document.body);
    // The instance only exists in the browser, so it is created here and handed to the context.
    setLenis(instance);
    return () => {
      cancelAnimationFrame(frame);
      dialogs.disconnect();
      resize.disconnect();
      instance.destroy();
      setLenis(null);
    };
  }, [enabled]);

  return lenis;
}
