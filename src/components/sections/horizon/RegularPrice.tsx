import type { CSSProperties } from 'react';
import { formatRupees } from '@/data/horizons';

export type RegularPriceVariant = 'hero' | 'bar' | 'pill';

interface RegularPriceProps {
  /** The regular (list) price in rupees, shown struck through after the offer price. */
  amount: number;
  /** "hero": small and raised on the hero price line; "bar": the header booking bar; "pill": the Children's offer. */
  variant: RegularPriceVariant;
}

/** Inline styles exactly as the static site wrote them (its scripts set these prices). */
const STYLES: Record<RegularPriceVariant, CSSProperties> = {
  hero: {
    marginLeft: '.55em',
    fontSize: '.62em',
    opacity: 0.55,
    verticalAlign: '.12em',
    textDecorationThickness: 1,
  },
  bar: { opacity: 0.6, marginLeft: 4 },
  pill: { opacity: 0.6, marginLeft: 4 },
};

/** The struck-through regular price, labelled for screen readers. */
export function RegularPrice({ amount, variant }: RegularPriceProps) {
  const price = formatRupees(amount);
  if (variant === 'pill') {
    return (
      <s style={STYLES.pill}>
        <span className="sr-only">Regular price </span>
        {price}
      </s>
    );
  }
  return (
    <s style={STYLES[variant]} aria-label={`Regular price ${price}`}>
      {price}
    </s>
  );
}
