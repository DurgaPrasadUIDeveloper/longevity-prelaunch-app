'use client';

import { useCallback, useMemo, useRef, useState, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { useScrollLock } from '@/hooks/useScrollLock';
import { SiteMenuContext, type SiteMenuApi } from '@/hooks/useSiteMenu';
import { useSiteScroll } from '@/hooks/useSiteScroll';

const SLIDE_MS = 500;

/**
 * Open/close logic of the site menu (static site: nav-fb-1117.js). The <dialog> opens with showModal(), the panel
 * slides down (.is-open, two frames later), the page scroll locks and html.menu-open is set; closing slides the panel
 * up for 0.5 s (instant with reduced motion) before the dialog closes.
 */
export function MenuProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const busy = useRef(false);
  const [expanded, setExpanded] = useState(false);
  const { header } = useSiteScroll();
  const scrollLock = useScrollLock();

  const open = useCallback(() => {
    const menu = dialogRef.current;
    if (!menu || menu.open || busy.current) return;
    header.show();
    menu.hidden = false;
    menu.showModal();
    menu.scrollTop = 0;
    scrollLock.lock();
    setExpanded(true);
    document.documentElement.classList.add('menu-open');
    requestAnimationFrame(() => requestAnimationFrame(() => menu.classList.add('is-open')));
    menu.querySelector<HTMLElement>('.mnav-close')?.focus({ preventScroll: true });
  }, [header, scrollLock]);

  const close = useCallback(
    (after?: () => void) => {
      const menu = dialogRef.current;
      if (!menu || !menu.open || busy.current) {
        after?.();
        return;
      }
      busy.current = true;
      menu.classList.remove('is-open');
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      setTimeout(
        () => {
          menu.close();
          menu.hidden = true;
          scrollLock.unlock();
          busy.current = false;
          // Rendered now, not later: the CSS hides the toggle while aria-expanded is "true", and it takes focus next.
          flushSync(() => setExpanded(false));
          document.documentElement.classList.remove('menu-open');
          if (after) after();
          else toggleRef.current?.focus({ preventScroll: true });
        },
        reduced ? 0 : SLIDE_MS,
      );
    },
    [scrollLock],
  );

  const api = useMemo<SiteMenuApi>(
    () => ({ expanded, dialogRef, toggleRef, open, close }),
    [expanded, open, close],
  );
  return <SiteMenuContext.Provider value={api}>{children}</SiteMenuContext.Provider>;
}
