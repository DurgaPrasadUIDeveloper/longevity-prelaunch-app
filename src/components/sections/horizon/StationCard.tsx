import type { ReactNode } from 'react';
import { stationPanelId } from '@/lib/horizon';
import type { RoomImage, StationBase } from '@/types/horizon';
import { StationFigure } from './StationFigure';

interface StationCardProps {
  station: StationBase;
  /** The photo for this page (a pathway may show its own). */
  image: RoomImage;
  /** What the station covers (grid, notes, cards). */
  children: ReactNode;
}

/** One station: heading and overview, the room photo, then what it covers. Focusable for the rail links. */
export function StationCard({ station, image, children }: StationCardProps) {
  const titleId = `station-title-${station.id}`;
  return (
    <article
      aria-labelledby={titleId}
      className="dd-station"
      data-station-panel={station.id}
      id={stationPanelId(station.id)}
      role="region"
      tabIndex={-1}
    >
      <div className="dd-station-main">
        <header className="dd-station-heading">
          <h3 id={titleId}>{station.title}</h3>
          <p className="dd-station-overview">{station.overview}</p>
        </header>
        <StationFigure image={image} caption={station.figcaption} />
        <div className="dd-station-copy">{children}</div>
      </div>
    </article>
  );
}
