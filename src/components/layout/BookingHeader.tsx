'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { MouseEvent } from 'react';
import { HashLink } from '@/components/ui/HashLink';
import { InlineIcon } from '@/components/ui/InlineIcon';
import { Wordmark } from '@/components/ui/Wordmark';
import { useBookingStore } from '@/hooks/useBookingStore';
import { useBookingUI } from '@/hooks/useBookingUI';
import { cart } from '@/lib/booking/cart';
import { user } from '@/lib/booking/storage';
import { bookingLink, routes } from '@/lib/routes';
import { MenuGlyph } from './MenuGlyph';

/** Header of the booking and legal pages (the pre-launch home header): logo, sections, "Your visit", menu. */
export function BookingHeader() {
  const ready = useBookingStore();
  const { openCart, setMenuOpen } = useBookingUI();
  const pathname = usePathname();
  const n = ready ? cart.items.length : 0;
  const acct = ready && user.get() ? 'Account' : 'Sign in';
  const nav = [
    ['assessment', bookingLink.horizon(), 'Assessment'],
    ['longevity', bookingLink.sessions(), 'Longevity'],
    ['account', routes.account, acct],
  ] as const;
  const active = pathname === routes.account ? 'account' : '';
  const cartClick = (e: MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    openCart();
  };
  return (
    <header className="hdr">
      <HashLink className="hdr-cta" href={bookingLink.horizon()}>
        Book your Horizon
      </HashLink>
      <button
        className="menu-btn m-only"
        type="button"
        aria-label="Open menu"
        data-menu=""
        onClick={() => setMenuOpen(true)}
      >
        <MenuGlyph />
      </button>
      <Link className="hdr-logo" href={routes.home} aria-label="Yoda Longevity, home">
        <Wordmark />
      </Link>
      <div className="hdr-r">
        <nav className="hdr-nav" aria-label="Sections">
          {nav.map(([k, href, t]) => (
            <HashLink key={k} href={href} className={active === k ? 'on' : ''}>
              {t}
            </HashLink>
          ))}
          <a href="#" data-cart="" onClick={cartClick}>
            Your visit{' '}
            <span className="visit-n" hidden={!n}>
              {n}
            </span>
          </a>
        </nav>
        <button
          className="bag-btn"
          type="button"
          aria-label="Your visit"
          data-cart=""
          onClick={cartClick}
        >
          <InlineIcon name="shopping_bag" />
          <b hidden={!n}>{n}</b>
        </button>
        <button
          className="menu-btn d-only"
          type="button"
          aria-label="Open menu"
          data-menu=""
          onClick={() => setMenuOpen(true)}
        >
          <MenuGlyph />
        </button>
      </div>
    </header>
  );
}
