import Link from 'next/link';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import { SymbolIcon } from '@/components/ui/SymbolIcon';
import type { PathwayCard as PathwayCardData } from '@/data/home';
import { rv } from './motionAttrs';

interface PathwayCardProps {
  card: PathwayCardData;
  index: number;
}

/** One Horizon (Men / Women / Children): photo, tags, price, and a link over the whole card. */
export function PathwayCard({ card, index }: PathwayCardProps) {
  const who = card.name.replace(/^Horizon for /, '');
  const cta = `Explore ${card.name}`;
  return (
    <article className={`qx-card qx-path qx-${card.cls}`} id={card.elementId} {...rv(index)}>
      <ResponsiveImage
        className="qx-hand"
        src={card.hand.src}
        srcSet={`${card.hand.src700} 700w, ${card.hand.src1200} 1200w`}
        sizes="(max-width: 767px) 92vw, 33vw"
        width={1200}
        height={1502}
        alt=""
      />
      <div className="qx-copy">
        <h3>
          Horizon for
          <br /> {who}
        </h3>
        <p className="qx-tags">{card.tags}</p>
        <p className="qx-price">
          <span className="qx-now">{card.price}</span>
          <s className="qx-was" aria-label={`Regular price ${card.was}`}>
            {card.was}
          </s>
        </p>
        <p className="qx-line">{card.line}</p>
        <span className="qx-cta-label" aria-hidden="true">
          {cta}
        </span>
      </div>
      <Link
        className="ddr-card-open"
        data-diagnostic={`pathway:${card.cls}`}
        aria-label={cta}
        href={card.href}
      >
        <span className="qx-arrow" aria-hidden="true">
          <SymbolIcon name="arrow" />
        </span>
      </Link>
    </article>
  );
}
