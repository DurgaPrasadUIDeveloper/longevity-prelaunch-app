import { stationsSection } from '@/data/horizon/shared';
import type { HorizonPathway } from '@/types/horizon';
import { AdultPanel } from './AdultPanel';
import { HorizonHero } from './HorizonHero';
import { JuniorPanel } from './JuniorPanel';
import { NextStepCta } from './NextStepCta';
import { PathwayTabs } from './PathwayTabs';

interface HorizonTemplateProps {
  pathway: HorizonPathway;
}

const SECTION_ID = 'stations';

/** One Horizon page (Men, Women or Children): hero, the pathway tabs and stations, and the next step. */
export function HorizonTemplate({ pathway }: HorizonTemplateProps) {
  const { panel } = pathway;
  return (
    <main id="main" tabIndex={-1}>
      <HorizonHero horizon={pathway.horizon} hero={pathway.hero} />
      <section aria-labelledby="stations-title" className="dd-section dd-wrap" id={SECTION_ID}>
        <div className="dd-section-head">
          <h2 id="stations-title">{stationsSection.title}</h2>
          <p>{stationsSection.intro}</p>
        </div>
        <PathwayTabs current={pathway.horizon} sectionId={SECTION_ID} />
        {panel.kind === 'adult' ? (
          <AdultPanel
            pathway={pathway.key === 'female' ? 'female' : 'male'}
            health={panel.health}
            overrides={panel.overrides}
          />
        ) : (
          <JuniorPanel />
        )}
      </section>
      {pathway.showNextStep && <NextStepCta horizon={pathway.horizon} />}
    </main>
  );
}
