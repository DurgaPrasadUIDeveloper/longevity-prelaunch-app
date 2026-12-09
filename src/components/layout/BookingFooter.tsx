import Link from 'next/link';
import { HashLink } from '@/components/ui/HashLink';
import { SocialLinks } from '@/components/ui/SocialLinks';
import { site } from '@/data/site';
import { bookingLink, homeAnchor, routes } from '@/lib/routes';

/** Footer of the booking and legal pages (the pre-launch home footer). */
export function BookingFooter() {
  return (
    <footer className="ft">
      <div className="ft-main">
        <div className="ft-brand">
          {/* eslint-disable-next-line @next/next/no-img-element -- the SVG wordmark, as on the static site */}
          <img
            className="ft-wm"
            src="/yesterday/assets/brand/YODA-Longevity-Wordmark-void.svg"
            alt="Yoda Longevity"
            width="220"
            height="16"
          />
          <p className="ft-tagline">{site.tagline}</p>
          <p className="ft-group">{site.group}</p>
        </div>
        <div className="ft-cols">
          <nav className="ft-col ft-nav" aria-label="Explore">
            <h2 className="ft-ch">Explore</h2>
            <HashLink href={bookingLink.horizon()}>Assessment</HashLink>
            <Link href={homeAnchor('myhealth')}>My Health</Link>
            <HashLink href={bookingLink.sessions()}>Longevity</HashLink>
            <Link href={homeAnchor('about')}>About</Link>
            <Link href={homeAnchor('visit')}>How your visit works</Link>
            <Link href={homeAnchor('faq')}>Questions</Link>
          </nav>
          <div className="ft-col ft-contact">
            <h2 className="ft-ch">Visit Yoda</h2>
            <address>
              {`${site.address.street},`}
              <br />
              {`${site.address.locality}, ${site.address.city} ${site.address.postalCode}`}
            </address>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={site.phone.href}>{site.phone.label}</a>
          </div>
          <div className="ft-col ft-follow">
            <h2 className="ft-ch">Follow us</h2>
            <SocialLinks />
          </div>
        </div>
      </div>
      <div className="ft-bottom">
        <p className="ft-copy">{`${site.copyright} · Prices in Indian rupees. GST may\u00a0apply.`}</p>
        <nav className="ft-policy" aria-label="Legal">
          <Link href={routes.privacy}>Privacy policy</Link>
          <Link href={routes.terms}>Terms of use</Link>
        </nav>
      </div>
    </footer>
  );
}
