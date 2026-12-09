import localFont from 'next/font/local';

/*
 * Home and Horizon pages. Every stylesheet asks for "Inter" (text) and "Inter Tight" (display); as on the
 * static site, those names are given the Jost and Marcellus files, restricted to the latin and latin-ext unicode ranges
 * (font loader options must be literals, so the ranges are written out). The real
 * Inter file is declared first, without a range, so letters outside those ranges fall back to it as before.
 * Declaration order matters: the last matching @font-face wins for a character.
 */
export const interFallback = localFont({
  variable: '--font-inter-fallback',
  src: './inter-latin-wght.woff2',
  weight: '100 900',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: 'font-family', value: 'Inter' }],
});

export const textExt = localFont({
  variable: '--font-text-ext',
  src: [
    { path: './jost-latin-ext-wght.woff2', weight: '100 900', style: 'normal' },
    { path: './jost-italic-latin-ext-wght.woff2', weight: '100 900', style: 'italic' },
  ],
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
  declarations: [
    { prop: 'font-family', value: 'Inter' },
    {
      prop: 'unicode-range',
      value:
        'U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF',
    },
  ],
});

export const text = localFont({
  variable: '--font-text',
  src: [
    { path: './jost-latin-wght.woff2', weight: '100 900', style: 'normal' },
    { path: './jost-italic-latin-wght.woff2', weight: '100 900', style: 'italic' },
  ],
  display: 'swap',
  adjustFontFallback: false,
  declarations: [
    { prop: 'font-family', value: 'Inter' },
    {
      prop: 'unicode-range',
      value:
        'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD',
    },
  ],
});

export const displayExt = localFont({
  variable: '--font-display-ext',
  src: './marcellus-latin-ext.woff2',
  weight: '100 900',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
  declarations: [
    { prop: 'font-family', value: 'Inter Tight' },
    {
      prop: 'unicode-range',
      value:
        'U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF',
    },
  ],
});

export const display = localFont({
  variable: '--font-display',
  src: './marcellus-latin.woff2',
  weight: '100 900',
  display: 'swap',
  adjustFontFallback: false,
  declarations: [
    { prop: 'font-family', value: 'Inter Tight' },
    {
      prop: 'unicode-range',
      value:
        'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD',
    },
  ],
});

/** Variable classes for <html>: they load the @font-face rules without setting any font-family. */
export const siteFontClasses = [interFallback, textExt, text, displayExt, display]
  .map((font) => font.variable)
  .join(' ');
