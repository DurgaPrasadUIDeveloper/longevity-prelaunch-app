import { SplitHeading } from '@/components/ui/SplitHeading';
import { care } from '@/data/home';
import { CareBehaviour } from './CareBehaviour';
import { CareTile } from './CareTile';
import { ENTRY, entryDelay } from './motionAttrs';

const SECTION_ID = 'care';

/** "Care that follows the findings." Longevity, Regenerative and Skin, as a pinned scroll story where it fits. */
export function CareStory() {
  return (
    <section className="cf" id={SECTION_ID} aria-labelledby="cf-h">
      <div className="cf-wrap">
        <header className="cf-head">
          <SplitHeading
            className="cf-h"
            id="cf-h"
            tabIndex={-1}
            text={care.title}
            dataReveal="cf"
          />
          <p className="cf-intro neo-enter" data-cf="" style={entryDelay(ENTRY.careIntro)}>
            {care.intro}
          </p>
        </header>
        <div className="care-runway">
          <div className="care-stage">
            <div className="care-canvas">
              <ul className="cf-list">
                {care.tiles.map((tile, i) => (
                  <CareTile key={tile.id} tile={tile} index={i} all={care.tiles} />
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
      <CareBehaviour sectionId={SECTION_ID} />
    </section>
  );
}
