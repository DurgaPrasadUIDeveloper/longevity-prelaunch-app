import Link from 'next/link';
import type { ReactNode } from 'react';
import { AccountLabel } from '@/components/layout/AccountLabel';
import { HeaderBehaviour } from '@/components/layout/HeaderBehaviour';
import { HeaderLogo } from '@/components/layout/HeaderLogo';
import { HorizonHeaderBehaviour } from '@/components/layout/HorizonHeaderBehaviour';
import { MenuToggle } from '@/components/layout/MenuToggle';
import { VisitCount } from '@/components/layout/VisitCount';
import { bookHorizonCta, headerNav } from '@/data/navigation';

export type SiteHeaderVariant = 'home' | 'horizon';

interface SiteHeaderProps {
  /**
   * "home": logo glides to the top, nav with the visit badge, "Book your Horizon" button.
   * "horizon": logo links home, no "Your visit" item, and `bookingBar` in place of the button; the bar turns light
   * only once the hero has scrolled away.
   */
  variant?: SiteHeaderVariant;
  /** Horizon pages: the booking bar (product, price and Book button), rendered between the nav and the menu button. */
  bookingBar?: ReactNode;
  /** Id of the hero; `.has-bar` is set once it has scrolled away under the header. */
  heroId?: string;
}

export const HEADER_ID = 'masthead';

/** The Horizon pages' hero (the header bar changes once it has scrolled away). */
const HORIZON_HERO = '.dd-hero';

/** The fixed site header (#masthead). Shared by the home and Horizon pages; needs MenuProvider and LenisProvider. */
export function SiteHeader({ variant = 'home', bookingBar, heroId }: SiteHeaderProps) {
  const onHome = variant === 'home';
  return (
    <>
      <div className={onHome ? 'masthead is-light' : 'masthead'} id={HEADER_ID} role="banner">
        <header className="hdr">
          <HeaderLogo onHome={onHome} />
          <ul className="hdr-nav" aria-label="Sections">
            {headerNav.map((item) =>
              item.kind === 'visit' && !onHome ? (
                <li key={item.href} className="hdr-item" />
              ) : (
                <li key={item.href} className="hdr-item">
                  <Link
                    className={item.kind === 'visit' ? 'nav-link yl-visit-link' : 'nav-link'}
                    href={item.href}
                  >
                    {item.kind === 'account' ? (
                      <AccountLabel label={item.label} asNavText />
                    ) : (
                      <span className="nav-t" data-t={item.label}>
                        {item.label}
                      </span>
                    )}
                    {item.kind === 'visit' && (
                      <>
                        {' '}
                        <VisitCount />
                      </>
                    )}
                  </Link>
                </li>
              ),
            )}
          </ul>
          {!onHome && bookingBar}
          <div className="hdr-end">
            {onHome && (
              <Link className="hdr-cta" id="open-register-hdr" href={bookHorizonCta.href}>
                {bookHorizonCta.label}
              </Link>
            )}
            <MenuToggle />
          </div>
        </header>
      </div>
      {onHome ? (
        <HeaderBehaviour headerId={HEADER_ID} heroId={heroId} />
      ) : (
        <HorizonHeaderBehaviour headerId={HEADER_ID} heroSelector={HORIZON_HERO} />
      )}
    </>
  );
}
