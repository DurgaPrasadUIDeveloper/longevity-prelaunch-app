import type { CSSProperties } from 'react';

/**
 * Attributes the static site's motion scripts added at load, rendered up front so the hooks only toggle classes:
 * - `rv(i)`: a scroll reveal (data-rv, --rv-i), active only once html.rv-on is set;
 * - `entry(i)`: an editorial fade-in (.neo-enter, --entry-delay, staggered in threes down the page).
 */
export const rv = (i: number, style?: CSSProperties) => ({
  'data-rv': '',
  style: { ...style, '--rv-i': i } as CSSProperties,
});

export const entryDelay = (i: number): CSSProperties =>
  ({ '--entry-delay': `${(i % 3) * 65}ms` }) as CSSProperties;

/** Running order of the .neo-enter elements (care intro, then per tile, programmes, My Health, About, FAQ). */
export const ENTRY = {
  careIntro: 0,
  careTile: (tile: number, part: 0 | 1 | 2) => 1 + tile * 3 + part,
  programmesIntro: 10,
  myHealthLead: 11,
  about: (i: number) => 12 + i,
  faq: (i: number) => 15 + i,
} as const;
