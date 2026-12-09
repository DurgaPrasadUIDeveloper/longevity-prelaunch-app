import Link from 'next/link';
import { bookingLink, routes } from '@/lib/routes';

/** The "Page not found" page, as on the static site's 404.html. */
export function NotFound() {
  return (
    <>
      <header>
        <Link href={routes.home} aria-label="Yoda Longevity home">
          {/* eslint-disable-next-line @next/next/no-img-element -- SVG wordmark served as-is, like the original */}
          <img
            src="/yesterday/assets/brand/YODA-Longevity-Wordmark-void.svg"
            width={220}
            height={16}
            alt="Yoda Longevity"
          />
        </Link>
      </header>
      <main>
        <p className="code">Page not found</p>
        <h1>This page has moved on.</h1>
        <p className="lead">
          The address may have changed or the page no longer exists. Start again from the home page,
          or book your visit.
        </p>
        <div className="acts">
          <Link className="primary" href={bookingLink.horizon()}>
            Book your Horizon
          </Link>
          <Link href={routes.home}>Go to the home page</Link>
        </div>
      </main>
    </>
  );
}
