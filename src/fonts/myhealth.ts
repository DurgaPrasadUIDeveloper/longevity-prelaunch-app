import localFont from 'next/font/local';

/* Fonts of the My Health phone mock-ups on the home page (same family names as the Figma export uses). */
export const mhText = localFont({
  variable: '--font-mh-text',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
  src: [
    { path: './mh-Poppins-Regular.woff2', weight: '400' },
    { path: './mh-Poppins-Medium.woff2', weight: '500 700' },
  ],
  declarations: [{ prop: 'font-family', value: 'MHPreviewText' }],
});

export const mhDisplay = localFont({
  variable: '--font-mh-display',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
  src: './mh-TenorSans-Regular.woff2',
  weight: '400',
  declarations: [{ prop: 'font-family', value: 'MHPreviewDisplay' }],
});

export const mhManrope = localFont({
  variable: '--font-mh-manrope',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
  src: './myhealth-manrope.woff2',
  weight: '200 800',
  declarations: [{ prop: 'font-family', value: 'MHPreviewManrope' }],
});

export const myHealthFontClasses = [mhText, mhDisplay, mhManrope].map((f) => f.variable).join(' ');
