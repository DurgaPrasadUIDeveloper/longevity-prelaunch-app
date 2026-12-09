import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { HorizonBody } from '@/components/layout/HorizonBody';
import { horizonIconClasses } from '@/fonts/horizon-icons';
import { siteFontClasses } from '@/fonts/site';
import '@/styles/horizon/index.css';

export const metadata: Metadata = {
  icons: { icon: '/yesterday/assets/brand/favicon.svg' },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#f4f2ed',
  colorScheme: 'light',
};

/**
 * Root layout of the three Horizon pages (their own CSS world: the static Horizon page's stylesheets, in their
 * original order). <body> carries the pathway the CSS keys on; scripts add state classes (hdr-hidden, menu-open…).
 */
export default function HorizonLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en-IN"
      className={`js nav-ready ${siteFontClasses} ${horizonIconClasses}`}
      data-nav="pill"
      suppressHydrationWarning
    >
      <HorizonBody>{children}</HorizonBody>
    </html>
  );
}
