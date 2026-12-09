'use client';

import { createContext, useContext, type ReactNode } from 'react';
import type { CartItem, FamilyMember, Person } from '@/types/booking';

export interface FamilyDialogOptions {
  /** The item the dialog was opened for: its age and gender rules are checked. */
  it?: CartItem;
  onSaved?: (p: FamilyMember) => void;
  /** Edit this member instead of adding one. */
  edit?: Person | null;
}

export interface SidePanelContent {
  /** Panel label (top bar and aria-label). */
  label: string;
  /** Renders the panel body and foot (`.pdr-b` and `.pdr-f`). */
  content: ReactNode;
}

/** Panels, dialogs and the toast shared by every booking and legal page (they were ui.js globals). */
export interface BookingUI {
  cartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  /** Booking page drawer (the Horizon drawer opened by ?h=). */
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  openSide: (s: SidePanelContent) => void;
  closeSide: () => void;
  /** A short message; `plain` hides "View your visit". */
  toast: (msg: string, plain?: boolean) => void;
  addFamily: (opts?: FamilyDialogOptions) => void;
}

export const BookingUIContext = createContext<BookingUI | null>(null);

export function useBookingUI(): BookingUI {
  const ui = useContext(BookingUIContext);
  if (!ui) throw new Error('useBookingUI must be used inside BookingUIProvider');
  return ui;
}
