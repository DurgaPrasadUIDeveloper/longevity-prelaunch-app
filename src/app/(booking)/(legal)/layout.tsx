import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { BookingChrome } from '@/components/layout/BookingChrome';
import { bookingFontClasses } from '@/fonts/booking';
import '@/styles/booking/base.css';
import '@/styles/booking/legal-page.css';

export const metadata: Metadata = {
  icons: { icon: '/yesterday/assets/brand/favicon.svg' },
};

/**
 * Root layout of the legal pages. They share the booking pages' header, footer and styles but were
 * lang "en-IN" with another favicon, so they are a root layout of their own.
 */
export default function BookingLegalLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={bookingFontClasses}>
      <body>
        <BookingChrome>{children}</BookingChrome>
      </body>
    </html>
  );
}
