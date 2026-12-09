import type { JuniorStation } from '@/types/horizon';
import { BriefNote } from './BriefNote';
import { CoveredGrid } from './CoveredGrid';
import { GeneticCard } from './GeneticCard';
import { SessionBanner } from './SessionBanner';

interface JuniorStationBodyProps {
  station: JuniorStation;
}

/** What a Children's station covers: lab groups, the genetic card, or a grid (with the session banner). */
export function JuniorStationBody({ station }: JuniorStationBodyProps) {
  switch (station.kind) {
    case 'labs':
      return (
        <section className="jh-blood-section">
          <CoveredGrid groups={station.groups} className="jh-lab-groups" />
          <BriefNote>{station.note}</BriefNote>
        </section>
      );
    case 'genetics':
      return (
        <section className="jh-genetic-section">
          <GeneticCard card={station.card} />
          <BriefNote>
            {station.note.before}
            <a href={station.note.link.href} target="_blank" rel="noopener">
              {station.note.link.label}
            </a>
            {station.note.after}
          </BriefNote>
        </section>
      );
    case 'grid':
      return (
        <>
          <CoveredGrid groups={station.groups} />
          <BriefNote>{station.note}</BriefNote>
          {station.banner && <SessionBanner banner={station.banner} />}
        </>
      );
  }
}
