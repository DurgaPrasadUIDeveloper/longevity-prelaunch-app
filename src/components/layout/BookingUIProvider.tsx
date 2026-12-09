'use client';

import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { CartSheet } from '@/components/sections/booking/CartSheet';
import { FamilyDialog } from '@/components/sections/booking/FamilyDialog';
import { SidePanel } from '@/components/sections/booking/SidePanel';
import { Toast } from '@/components/sections/booking/Toast';
import {
  BookingUIContext,
  type BookingUI,
  type FamilyDialogOptions,
  type SidePanelContent,
} from '@/hooks/useBookingUI';
import { cartList } from '@/lib/booking/cart';
import { routes } from '@/lib/routes';

interface BookingUIProviderProps {
  children: ReactNode;
}

interface ToastState {
  message: string;
  show: boolean;
  top: boolean;
  hideAction: boolean;
}

/** Elements whose clicks and focus are not remembered as "the button that opened the panel". */
const IN_PANEL = '.sheet, .drawer, .pdr, .mnav, .toast';
const FOCUSABLE =
  'a[href], button:not([disabled]):not([tabindex="-1"]), input:not([disabled]), select, [tabindex]:not([tabindex="-1"])';

/**
 * Owns the panels, dialogs and toast of the booking world (cart, menu, drawer, side panel, family
 * dialog) and mirrors their state on <body> classes (open, dopen, popen, fopen) that base.css styles.
 * Also: Tab stays inside an open panel, Escape closes panels, and focus returns to the opener.
 */
export function BookingUIProvider({ children }: BookingUIProviderProps) {
  const pathname = usePathname();
  const [cartOpen, setCartOpen] = useState(false);
  const [cartMounted, setCartMounted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [side, setSide] = useState<SidePanelContent | null>(null);
  const [sideOpen, setSideOpen] = useState(false);
  const [toastState, setToastState] = useState<ToastState | null>(null);
  const [family, setFamily] = useState<FamilyDialogOptions | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const lastFocus = useRef<HTMLElement | null>(null);

  // A new page (client navigation) starts with every panel closed, as a page load did.
  const [shownPath, setShownPath] = useState(pathname);
  if (shownPath !== pathname) {
    setShownPath(pathname);
    setCartOpen(false);
    setMenuOpen(false);
    setDrawerOpen(false);
    setSideOpen(false);
  }

  const openCart = useCallback(() => {
    setToastState((t) => (t ? { ...t, show: false } : t));
    cartList.undo = null;
    cartList.edit = null;
    setCartMounted(true);
    setCartOpen(true);
  }, []);
  const closeCart = useCallback(() => {
    cartList.endEdit();
    setCartOpen(false);
  }, []);
  const openSide = useCallback((s: SidePanelContent) => {
    setSide(s);
    setSideOpen(true);
  }, []);
  const closeSide = useCallback(() => setSideOpen(false), []);

  const toast = useCallback((message: string, plain = false) => {
    const top = window.location.pathname === routes.checkout;
    const hideAction = plain || top || document.body.classList.contains('open');
    setToastState({ message, show: true, top, hideAction });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(
      () => setToastState((t) => (t ? { ...t, show: false } : t)),
      3600,
    );
  }, []);

  const addFamily = useCallback((opts: FamilyDialogOptions = {}) => setFamily(opts), []);

  // Body classes that base.css uses for the open panels.
  useEffect(() => {
    const b = document.body.classList;
    b.toggle('open', cartOpen);
    b.toggle('dopen', drawerOpen);
    b.toggle('popen', sideOpen);
    b.toggle('fopen', !!family);
  }, [cartOpen, drawerOpen, sideOpen, family]);

  // Remember the last button or link used outside the panels, to give focus back when they close.
  useEffect(() => {
    const remember = (e: Event) => {
      const t = e.target as Element | null;
      const b = e.type === 'click' ? t?.closest?.('button, a') : t;
      if (b instanceof HTMLElement && !b.closest(IN_PANEL)) lastFocus.current = b;
    };
    document.addEventListener('click', remember);
    document.addEventListener('focusin', remember);
    return () => {
      document.removeEventListener('click', remember);
      document.removeEventListener('focusin', remember);
    };
  }, []);

  const anyOpen = cartOpen || drawerOpen || sideOpen;
  const wasOpen = useRef(anyOpen);
  useEffect(() => {
    if (wasOpen.current && !anyOpen) {
      cartList.endEdit();
      const last = lastFocus.current;
      if (last && last.isConnected && last.offsetParent) last.focus({ preventScroll: true });
    }
    wasOpen.current = anyOpen;
  }, [anyOpen]);

  // Tab stays inside the open panel; Escape closes every panel and the menu.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCartOpen(false);
        setDrawerOpen(false);
        setSideOpen(false);
        setMenuOpen(false);
        return;
      }
      if (e.key !== 'Tab') return;
      const b = document.body.classList;
      const panel = b.contains('popen')
        ? document.querySelector('.pdr')
        : b.contains('open')
          ? document.querySelector('.sheet')
          : b.contains('dopen')
            ? document.querySelector('.drawer')
            : document.querySelector('.mnav.open');
      if (!panel) return;
      const f = [...panel.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
        (x) => x.offsetParent !== null,
      );
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (!panel.contains(document.activeElement)) {
        e.preventDefault();
        first.focus();
      } else if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const ui = useMemo<BookingUI>(
    () => ({
      cartOpen,
      openCart,
      closeCart,
      menuOpen,
      setMenuOpen,
      drawerOpen,
      setDrawerOpen,
      openSide,
      closeSide,
      toast,
      addFamily,
    }),
    [cartOpen, openCart, closeCart, menuOpen, drawerOpen, openSide, closeSide, toast, addFamily],
  );

  return (
    <BookingUIContext.Provider value={ui}>
      {children}
      {cartMounted && <CartSheet open={cartOpen} />}
      {toastState && (
        <Toast
          message={toastState.message}
          show={toastState.show}
          top={toastState.top}
          hideAction={toastState.hideAction}
          onView={openCart}
        />
      )}
      {side && (
        <SidePanel label={side.label} open={sideOpen} onClose={closeSide}>
          {side.content}
        </SidePanel>
      )}
      {family && <FamilyDialog {...family} onClose={() => setFamily(null)} />}
    </BookingUIContext.Provider>
  );
}
