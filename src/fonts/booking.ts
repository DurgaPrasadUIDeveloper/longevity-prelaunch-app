import localFont from 'next/font/local';

/* Booking and legal pages: the same Jost and Marcellus files under the names booking CSS uses. */
export const bookingText = localFont({
  variable: '--font-booking-text',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
  src: './jost-latin-wght.woff2',
  weight: '100 900',
  declarations: [{ prop: 'font-family', value: 'YL Text' }],
});

export const bookingDisplay = localFont({
  variable: '--font-booking-display',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
  src: './marcellus-latin.woff2',
  declarations: [{ prop: 'font-family', value: 'YL Display' }],
});

export const bookingFontClasses = [bookingText, bookingDisplay].map((f) => f.variable).join(' ');
