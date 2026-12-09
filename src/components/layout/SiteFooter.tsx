import Link from 'next/link';
import type { CSSProperties } from 'react';
import { SocialLinks } from '@/components/ui/SocialLinks';
import { footerExplore, legalLinks, type AnchorBase } from '@/data/navigation';
import { site } from '@/data/site';
import { routes } from '@/lib/routes';

export type SiteFooterVariant = 'full' | 'compact';

interface SiteFooterProps {
  /** "full": the home footer (brand, Explore, Visit Yoda, Follow us, legal). "compact": the Horizon pages' footer. */
  variant: SiteFooterVariant;
  /** Where the Explore links point ("" on home). */
  anchorBase?: AnchorBase;
}

const WORDMARK = '/yesterday/assets/brand/YODA-Longevity-Wordmark-void.svg';

/** Quiet entrance reveal, staggered (CSS only acts once html.rv-on is set). */
const rv = (i: number) => ({ 'data-rv': '', style: { '--rv-i': i } as CSSProperties });

/** The site footer. Shared by the home and Horizon pages. */
export function SiteFooter({ variant, anchorBase = '' }: SiteFooterProps) {
  if (variant === 'compact') {
    return (
      <footer className="dd-footer dd-wrap">
        <Link href={routes.home} aria-label="Yoda Longevity home">
          {/* eslint-disable-next-line @next/next/no-img-element -- SVG wordmark, served as-is. */}
          <img src={WORDMARK} width={220} height={16} alt={site.name} />
        </Link>
        <p>{site.group}</p>
        {/* One text run, as on the static page (separate runs shape the line slightly differently). */}
        <p>{`${site.address.street}, ${site.address.locality}, ${site.address.city} ${site.address.postalCode}`}</p>
        <p className="ft-contact-lines">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <br />
          <a href={site.phone.href}>{site.phone.label}</a>
        </p>
        <div className="ft-follow">
          <p className="ft-follow-label">Follow us</p>
          <SocialLinks />
        </div>
        <div>
          {legalLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
          <span>{site.copyright}</span>
        </div>
      </footer>
    );
  }

  return (
    <footer className="ft" id="footer">
      <div className="ft-main">
        <div className="ft-brand" {...rv(0)}>
          {/* eslint-disable-next-line @next/next/no-img-element -- SVG wordmark, served as-is. */}
          <img
            className="ft-wm"
            src={WORDMARK}
            alt={site.name}
            width={220}
            height={16}
            loading="lazy"
          />
          <p className="ft-tagline">{site.tagline}</p>
          <p className="ft-group">{site.group}</p>
        </div>
        <div className="ft-cols">
          <nav className="ft-col ft-nav" aria-labelledby="ft-explore-h" {...rv(1)}>
            <h2 className="ft-ch" id="ft-explore-h">
              Explore
            </h2>
            {footerExplore(anchorBase).map((link) =>
              anchorBase ? (
                <Link key={link.href} href={link.href}>
                  {link.label}
                </Link>
              ) : (
                <a key={link.href} href={link.href}>
                  {link.label}
                </a>
              ),
            )}
          </nav>
          <div className="ft-col ft-contact" role="group" aria-labelledby="ft-contact-h" {...rv(2)}>
            <h2 className="ft-ch" id="ft-contact-h">
              Visit Yoda
            </h2>
            <address>
              {site.address.street},
              <br />
              {site.address.locality}, {site.address.city} {site.address.postalCode}
            </address>
            <a className="ft-contact-link" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <a className="ft-contact-link" href={site.phone.href}>
              {site.phone.label}
            </a>
          </div>
          <div className="ft-col ft-follow" role="group" aria-labelledby="ft-follow-h" {...rv(3)}>
            <h2 className="ft-ch" id="ft-follow-h">
              Follow us
            </h2>
            <SocialLinks />
          </div>
        </div>
      </div>
      <div className="ft-bottom">
        <p className="ft-copy">{site.copyright}</p>
        <nav className="ft-policy-links" aria-label="Legal">
          {legalLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
