import { adultStations, assessmentGuidance } from '@/data/horizon/shared';
import { ADULT_PANEL_ID } from '@/lib/horizon';
import type { AdultOverrides, PathwayHealth, PathwayKey } from '@/types/horizon';
import { BriefNote } from './BriefNote';
import { CoveredGrid } from './CoveredGrid';
import { PathwayHealthBlock } from './PathwayHealthBlock';
import { StationAnnouncement } from './StationAnnouncement';
import { StationCard } from './StationCard';
import { StationRail } from './StationRail';

interface AdultPanelProps {
  pathway: Extract<PathwayKey, 'male' | 'female'>;
  health: PathwayHealth;
  overrides: AdultOverrides;
}

/** Horizon for Men / Women: the pathway's health block, then the nine stations beside the rail. */
export function AdultPanel({ pathway, health, overrides }: AdultPanelProps) {
  return (
    <div
      aria-labelledby={`horizon-tab-${pathway}`}
      id={ADULT_PANEL_ID}
      role="tabpanel"
      tabIndex={0}
      data-horizon-carousel="adult"
    >
      <PathwayHealthBlock health={health} pathway={pathway} />
      <div className="dd-assessment-layout">
        <StationRail stations={adultStations} />
        <StationAnnouncement />
        <div className="dd-stations dd-station-stage">
          {adultStations.map((station) => (
            <StationCard
              key={station.id}
              station={station}
              image={overrides.images?.[station.id] ?? station.image}
            >
              <CoveredGrid
                groups={[...station.groups, ...(overrides.extraGroups?.[station.id] ?? [])]}
              />
              <BriefNote>{station.note}</BriefNote>
              {overrides.extraNotes?.[station.id]?.map((note) => (
                <BriefNote key={note.text} pathway={note.pathway}>
                  {note.text}
                </BriefNote>
              ))}
            </StationCard>
          ))}
        </div>
        <p className="dd-assessment-guidance">{assessmentGuidance}</p>
      </div>
    </div>
  );
}
