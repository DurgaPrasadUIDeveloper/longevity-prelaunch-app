import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { myHealthFontClasses } from '@/fonts/myhealth';
import { siteFontClasses } from '@/fonts/site';
import '@/styles/home/index.css';

const BRAND = '/yesterday/assets/brand';

export const metadata: Metadata = {
  icons: {
    icon: [
      { url: `${BRAND}/favicon-rounded.svg`, type: 'image/svg+xml' },
      { url: `${BRAND}/favicon-rounded-32.png`, sizes: '32x32', type: 'image/png' },
      { url: `${BRAND}/favicon-rounded-16.png`, sizes: '16x16', type: 'image/png' },
      { url: `${BRAND}/favicon-rounded.ico`, sizes: 'any' },
    ],
    apple: `${BRAND}/apple-touch-icon-180.png`,
  },
  other: { 'apple-mobile-web-app-status-bar-style': 'black-translucent' },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#0E0E0F',
  colorScheme: 'dark',
};

/**
 * Design switches the static site's stylesheets read from <html> (each picks one variant of a section). They are
 * fixed for the home page; scripts add state classes (lenis, rv-on, hdr-hidden, menu-open…) after load.
 */
const DESIGN_FLAGS = {
  'data-nav': 'pill',
  'data-points': 'bar',
  'data-hz': '2',
  'data-of': '4',
  'data-bh': 'a',
  'data-cf': 'a',
  'data-ar': 'b',
  'data-qc': 'b',
  'data-areas': '2',
  'data-s2': '1',
  'data-hf': '3',
  'data-photos': 'off',
  'data-fx': '3',
  'data-hc': '4',
  'data-ci': '1',
  'data-hv': '1',
  'data-ty': '3',
  'data-hm': '2',
  'data-cards': '1',
};

/** Root layout of the home page (its own CSS world: the static home stylesheets, in their original order). */
export default function HomeLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en-IN"
      className={`js nav-ready ${siteFontClasses} ${myHealthFontClasses}`}
      {...DESIGN_FLAGS}
      suppressHydrationWarning
    >
      <body>{children}</body>
    </html>
  );
}
