import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { BookingChrome } from '@/components/layout/BookingChrome';
import { bookingFontClasses } from '@/fonts/booking';
import '@/styles/booking/base.css';

export const metadata: Metadata = {
  icons: {
    icon: [
      { url: '/yesterday/assets/brand/favicon-rounded.svg', type: 'image/svg+xml' },
      { url: '/yesterday/assets/brand/favicon-rounded-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/yesterday/assets/brand/favicon-rounded.ico', sizes: 'any' },
    ],
  },
};

/** Root layout of the booking pages (booking, checkout, account): lang "en", as on the static site. */
export default function BookingShopLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={bookingFontClasses}>
      <body>
        <BookingChrome>{children}</BookingChrome>
      </body>
    </html>
  );
}
