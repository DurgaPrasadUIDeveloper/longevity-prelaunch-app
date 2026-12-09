import localFont from 'next/font/local';

/* Material Symbols subsets used as ligature icons on the Horizon pages. */
export const diagnosticIcons = localFont({
  variable: '--font-diagnostic-icons',
  display: 'block',
  preload: false,
  adjustFontFallback: false,
  src: './material-symbols-rounded-inside.woff2',
  weight: '100 700',
  declarations: [{ prop: 'font-family', value: 'Yoda Diagnostic Icons' }],
});

export const scanIcon = localFont({
  variable: '--font-scan-icon',
  display: 'block',
  preload: false,
  adjustFontFallback: false,
  src: './material-symbols-rounded-horizon-300-v5.woff2',
  weight: '300',
  declarations: [{ prop: 'font-family', value: 'Yoda Scan Icon' }],
});

export const horizonIconClasses = [diagnosticIcons, scanIcon].map((f) => f.variable).join(' ');
