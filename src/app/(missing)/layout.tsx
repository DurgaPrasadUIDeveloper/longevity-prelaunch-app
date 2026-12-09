import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { notFoundFontClasses } from '@/fonts/missing';
import '@/styles/missing.css';

export const metadata: Metadata = {
  title: 'Page not found | Yoda Longevity',
  robots: { index: false },
  icons: {
    icon: [
      { url: '/yesterday/assets/brand/favicon-rounded.svg', type: 'image/svg+xml' },
      { url: '/yesterday/assets/brand/favicon-rounded.ico', sizes: 'any' },
    ],
  },
};

/** Root layout for unknown URLs: the standalone "Page not found" design. */
export default function MissingLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={notFoundFontClasses}>
      <body>{children}</body>
    </html>
  );
}
