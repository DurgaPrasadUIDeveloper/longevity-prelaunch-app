import localFont from 'next/font/local';

/* The "Page not found" page names the files Jost and Marcellus. */
export const notFoundText = localFont({
  variable: '--font-not-found-text',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
  src: './jost-latin-wght.woff2',
  weight: '100 900',
  declarations: [{ prop: 'font-family', value: 'Jost' }],
});

export const notFoundDisplay = localFont({
  variable: '--font-not-found-display',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
  src: './marcellus-latin.woff2',
  declarations: [{ prop: 'font-family', value: 'Marcellus' }],
});

export const notFoundFontClasses = [notFoundText, notFoundDisplay].map((f) => f.variable).join(' ');
