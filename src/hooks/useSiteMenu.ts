'use client';

import { createContext, useContext, type RefObject } from 'react';

export interface SiteMenuApi {
  /** Whether the menu is open (drives the toggle's aria-expanded). */
  expanded: boolean;
  dialogRef: RefObject<HTMLDialogElement | null>;
  toggleRef: RefObject<HTMLButtonElement | null>;
  open: () => void;
  /** Close the menu (0.5 s slide), then run `after` (or return focus to the toggle). */
  close: (after?: () => void) => void;
}

export const SiteMenuContext = createContext<SiteMenuApi | null>(null);

/** The site menu's state and actions (see MenuProvider). */
export function useSiteMenu(): SiteMenuApi {
  const api = useContext(SiteMenuContext);
  if (!api) throw new Error('useSiteMenu must be used inside <MenuProvider>.');
  return api;
}
