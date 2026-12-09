import { juniorStations } from '@/data/horizon/kids';
import { JUNIOR_PANEL_ID } from '@/lib/horizon';
import { JuniorIntro } from './JuniorIntro';
import { JuniorStationBody } from './JuniorStationBody';
import { StationAnnouncement } from './StationAnnouncement';
import { StationCard } from './StationCard';
import { StationRail } from './StationRail';

/** Horizon for Children: the introduction, then the seven stations beside the rail. */
export function JuniorPanel() {
  return (
    <div
      id={JUNIOR_PANEL_ID}
      data-horizon-carousel="junior"
      role="tabpanel"
      aria-labelledby="horizon-tab-junior"
      tabIndex={0}
    >
      <JuniorIntro />
      <div className="dd-assessment-layout">
        <StationRail stations={juniorStations} withControls />
        <StationAnnouncement />
        <div className="dd-stations dd-station-stage" aria-live="off">
          {juniorStations.map((station) => (
            <StationCard key={station.id} station={station} image={station.image}>
              <JuniorStationBody station={station} />
            </StationCard>
          ))}
        </div>
      </div>
    </div>
  );
}
