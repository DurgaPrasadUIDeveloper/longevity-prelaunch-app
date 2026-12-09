'use client';

import Link from 'next/link';
import type { MouseEvent, SyntheticEvent } from 'react';
import { AccountLabel } from '@/components/layout/AccountLabel';
import { HeaderLogo } from '@/components/layout/HeaderLogo';
import { bookHorizonCta, horizonLinks, menuLinks, type AnchorBase } from '@/data/navigation';
import { site } from '@/data/site';
import { useSiteMenu } from '@/hooks/useSiteMenu';
import { useSiteScroll } from '@/hooks/useSiteScroll';
import { routes } from '@/lib/routes';

interface SiteMenuProps {
  /** "" on the home page (section links are "#visit"), "/" elsewhere ("/#myhealth"). */
  anchorBase: AnchorBase;
}

/** The menu panel (<dialog id="mobile-nav-panel">), opened by the header's menu button at every width. */
export function SiteMenu({ anchorBase }: SiteMenuProps) {
  const { dialogRef, close } = useSiteMenu();
  const { lenis, scrollToY, landY } = useSiteScroll();
  const onHome = anchorBase === '';

  // Escape: slide the panel away instead of the instant native close.
  const onCancel = (e: SyntheticEvent<HTMLDialogElement>) => {
    e.preventDefault();
    close();
  };
  // A click below the panel (outside its box) closes it.
  const onBackdrop = (e: MouseEvent<HTMLDialogElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    if (e.target === e.currentTarget && (e.clientY > r.bottom || e.clientY < r.top)) close();
  };
  // In-page section links close the menu first, then land on the section.
  const onSectionLink = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith('#')) return;
    e.preventDefault();
    close(() => {
      const target = document.querySelector(href);
      if (target) {
        if (lenis) scrollToY(landY(target), { ease: 'lerp' });
        else
          target.scrollIntoView({
            behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
          });
      }
      history.replaceState(null, '', href);
    });
  };

  return (
    <dialog
      ref={dialogRef}
      className="mnav"
      id="mobile-nav-panel"
      aria-label="Site navigation"
      hidden
      data-lenis-prevent=""
      onCancel={onCancel}
      onClick={onBackdrop}
    >
      <div className="mnav-top">
        <HeaderLogo onHome={onHome} inMenu />
        <button
          type="button"
          className="mnav-close"
          id="mobile-nav-close"
          aria-label="Close menu"
          onClick={() => close()}
        >
          <span className="menu-glyph" aria-hidden="true">
            <span />
            <span />
          </span>
        </button>
      </div>
      <nav className="mobile-nav-panel mnav-links" aria-label="Sections">
        {menuLinks(anchorBase).map((link) =>
          link.href.startsWith('#') ? (
            <a key={link.href} href={link.href} onClick={(e) => onSectionLink(e, link.href)}>
              {link.label}
            </a>
          ) : (
            <Link key={link.href} href={link.href}>
              {link.href === routes.account ? <AccountLabel label={link.label} /> : link.label}
            </Link>
          ),
        )}
      </nav>
      <nav className="mnav-horizons" aria-label="Horizon assessments">
        {horizonLinks.map((link) => (
          <Link key={link.href} href={link.href}>
            {link.label}
          </Link>
        ))}
      </nav>
      <div className="mnav-foot">
        <span className="menu-label-mask">
          <Link
            className="mnav-cta menu-label-motion"
            id="open-register-menu"
            href={bookHorizonCta.href}
          >
            {bookHorizonCta.label}
          </Link>
        </span>
        <span className="menu-label-mask">
          <span className="mnav-meta menu-label-motion">{site.address.short}</span>
        </span>
      </div>
    </dialog>
  );
}
