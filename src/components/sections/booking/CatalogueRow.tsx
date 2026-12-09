import type { ReactNode } from 'react';
import { CssSizedImage } from '@/components/ui/CssSizedImage';

interface CatalogueRowProps {
  img?: string;
  name: string;
  line: string;
  /** The price cell: the bold amount and the small text after it. */
  price: ReactNode;
  /** The Add or Enquire control. */
  action: ReactNode;
}

/** One row of a booking catalogue list (Wellness sessions, Advanced tests). */
export function CatalogueRow({ img, name, line, price, action }: CatalogueRowProps) {
  return (
    <div className="r2">
      <CssSizedImage src={img} alt="" loading="lazy" />
      <div className="tx">
        <h4>{name}</h4>
        <p className="ln">{line}</p>
      </div>
      <p className="pr2">{price}</p>
      {action}
    </div>
  );
}
