'use client';

import Link from 'next/link';
import { useEffect, useRef, type MouseEvent } from 'react';
import { HashLink } from '@/components/ui/HashLink';
import { InlineIcon } from '@/components/ui/InlineIcon';
import { Wordmark } from '@/components/ui/Wordmark';
import { site } from '@/data/site';
import { useBookingStore } from '@/hooks/useBookingStore';
import { useBookingUI } from '@/hooks/useBookingUI';
import { cart } from '@/lib/booking/cart';
import { user } from '@/lib/booking/storage';
import { bookingLink, homeAnchor, routes } from '@/lib/routes';

/** The menu panel of the booking and legal pages. */
export function BookingMenu() {
  const ready = useBookingStore();
  const { menuOpen, setMenuOpen, openCart } = useBookingUI();
  const panel = useRef<HTMLDivElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const n = ready ? cart.items.length : 0;
  const acct = ready && user.get() ? 'Account' : 'Sign in';

  useEffect(() => {
    if (menuOpen) {
      close.current?.focus();
      return;
    }
    // Closed with focus inside: back to the menu button that is on screen.
    if (panel.current?.contains(document.activeElement)) {
      const b = [...document.querySelectorAll<HTMLElement>('[data-menu]')].find(
        (x) => x.offsetParent,
      );
      b?.focus({ preventScroll: true });
    }
  }, [menuOpen]);

  const cartClick = (e: MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    openCart();
  };
  return (
    <div
      ref={panel}
      className={`mnav${menuOpen ? ' open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
    >
      <div className="mnav-top">
        <Link className="hdr-logo" href={routes.home} aria-label="Yoda Longevity, home">
          <Wordmark />
        </Link>
        <button
          ref={close}
          className="menu-btn"
          type="button"
          aria-label="Close menu"
          data-menu-close=""
          onClick={() => setMenuOpen(false)}
        >
          <InlineIcon name="close" />
        </button>
      </div>
      <nav className="mnav-links">
        <HashLink href={bookingLink.horizon()}>Assessment</HashLink>
        <HashLink href={bookingLink.sessions()}>Longevity</HashLink>
        <Link href={homeAnchor('visit')}>How your visit works</Link>
        <Link href={homeAnchor('myhealth')}>My Health</Link>
        <Link href={homeAnchor('about')}>About</Link>
        <Link href={homeAnchor('faq')}>Questions</Link>
      </nav>
      <div className="mnav-sub">
        <a href="#" data-cart="" onClick={cartClick}>
          Your visit{' '}
          <span className="visit-n" hidden={!n}>
            {n}
          </span>
        </a>
        <HashLink href={routes.account}>{acct}</HashLink>
      </div>
      <div className="mnav-foot">
        <HashLink className="btn" href={bookingLink.horizon()}>
          Book your Horizon
        </HashLink>
        <span>{site.address.short}</span>
      </div>
    </div>
  );
}
