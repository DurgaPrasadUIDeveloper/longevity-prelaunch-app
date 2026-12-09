import type { PathwayHealth, PathwayKey } from '@/types/horizon';
import { BreastScreening } from './BreastScreening';
import { BriefNote } from './BriefNote';
import { CoveredGrid } from './CoveredGrid';

interface PathwayHealthBlockProps {
  health: PathwayHealth;
  pathway: PathwayKey;
}

/** The cream "Men's health" / "Women's health" block above the adult stations. */
export function PathwayHealthBlock({ health, pathway }: PathwayHealthBlockProps) {
  return (
    <section
      className="dd-pathway-health"
      data-horizon-content={pathway}
      aria-labelledby={health.headingId}
    >
      <h3 id={health.headingId}>{health.title}</h3>
      <CoveredGrid groups={health.items} />
      {health.note && <BriefNote pathway={health.note.pathway}>{health.note.text}</BriefNote>}
      {health.breastScreening && <BreastScreening screening={health.breastScreening} />}
    </section>
  );
}
