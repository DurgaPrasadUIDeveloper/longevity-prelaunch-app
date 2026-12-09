'use client';

import { useEffect, useState } from 'react';

/**
 * True for 900 ms after a side panel opens, for the `.enter` class: the panel's contents settle in a beat
 * after it (base.css). Once per open, never on a redraw.
 */
export function usePanelEnter(open: boolean): boolean {
  const [enter, setEnter] = useState(false);
  useEffect(() => {
    if (!open) return;
    // Restart the animation on the next frame, after the closed state has been painted.
    const raf = requestAnimationFrame(() => setEnter(true));
    const t = setTimeout(() => setEnter(false), 900);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t);
      setEnter(false);
    };
  }, [open]);
  return enter;
}
