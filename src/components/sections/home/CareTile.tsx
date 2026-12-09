import Link from 'next/link';
import type { CSSProperties } from 'react';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import { SplitHeading } from '@/components/ui/SplitHeading';
import type { CareTile as CareTileData } from '@/data/home';
import { ENTRY, entryDelay } from './motionAttrs';

interface CareTileProps {
  tile: CareTileData;
  index: number;
  /** All three tiles, for the story's tab row (each panel carries the full row). */
  all: readonly CareTileData[];
}

/** One Care area: photo, tab row (pinned story only), title, line, service chips and a booking link. */
export function CareTile({ tile, index, all }: CareTileProps) {
  return (
    <li
      className={`cf-tile ${tile.cls}`}
      id={tile.id}
      data-cf=""
      style={{ '--i': index, '--care-index': index } as CSSProperties}
    >
      <figure className="cf-fig">
        {tile.images.map((img) => (
          <ResponsiveImage
            key={img.src1600}
            className={img.forService ? 'yl-card-img cf-alt' : 'yl-card-img'}
            data={img.forService ? { 'data-for': img.forService } : undefined}
            src={img.src1600}
            srcSet={`${img.src800} 800w, ${img.src1600} 1600w`}
            sizes="(max-width: 767px) 100vw, 58vw"
            width={1600}
            height={1700}
            alt=""
          />
        ))}
      </figure>
      <div className="cf-body">
        <nav className="care-story-nav" aria-label="Care services">
          {all.map((t, i) => (
            <button key={t.id} type="button" aria-pressed={i === index} aria-controls={t.id}>
              {t.title}
            </button>
          ))}
        </nav>
        <SplitHeading as="h3" className="cf-t" text={tile.title} />
        <p className="cf-d neo-enter" style={entryDelay(ENTRY.careTile(index, 0))}>
          {tile.desc}
        </p>
        <ul
          className="cf-tags cf-chips neo-enter"
          aria-label={`${tile.title} services`}
          style={entryDelay(ENTRY.careTile(index, 1))}
        >
          {tile.chips.map((chip) => (
            <li key={chip.service}>
              <Link className="cf-chip" data-care-service={chip.service} href={chip.href}>
                {chip.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          className="cf-register neo-enter"
          id={tile.cta.id}
          href={tile.cta.href}
          style={entryDelay(ENTRY.careTile(index, 2))}
        >
          {tile.cta.label}
        </Link>
      </div>
    </li>
  );
}
