import type { NextConfig } from 'next';

type Redirect = Awaited<ReturnType<NonNullable<NextConfig['redirects']>>>[number];

/** A permanent (301) redirect from an old static-site URL to its new route. */
const moved = (source: string, destination: string, has?: Redirect['has']): Redirect => ({
  source,
  destination,
  statusCode: 301,
  ...(has ? { has } : {}),
});

const pathway = (value: string): Redirect['has'] => [{ type: 'query', key: 'pathway', value }];

/** Old .html and /diagnostics URLs → new routes. Query strings are passed through by Next.js. */
const oldUrls: Redirect[] = [
  moved('/index.html', '/'),
  // The three Horizon pages were one page switched by ?pathway= (default: male).
  ...['/diagnostics', '/diagnostics/index.html'].flatMap((source) => [
    moved(source, '/horizon-for-women', pathway('female')),
    moved(source, '/horizon-for-kids', pathway('junior')),
    moved(source, '/horizon-for-men'),
  ]),
  moved('/booking/index.html', '/booking'),
  moved('/booking/checkout.html', '/booking/checkout'),
  moved('/booking/account.html', '/booking/account'),
  // Former redirect stubs: assessment keeps its ?h=men|women|children query.
  moved('/booking/assessment.html', '/booking#horizon'),
  moved('/booking/longevity.html', '/booking#sessions'),
  moved('/privacy-policy.html', '/privacy-policy'),
  moved('/terms-of-use.html', '/terms-of-use'),
];

/** Same caching as the static site's _headers file (file names are not hashed; bust with ?v=). */
const immutable = [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  async redirects() {
    return oldUrls;
  },
  async headers() {
    return [
      { source: '/assets/:path*', headers: immutable },
      { source: '/yesterday/:path*', headers: immutable },
    ];
  },
};

export default nextConfig;
