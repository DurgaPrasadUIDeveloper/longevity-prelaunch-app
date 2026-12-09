import { SlIcon } from '@/components/ui/SlIcon';
import { SplitHeading } from '@/components/ui/SplitHeading';
import { myHealth } from '@/data/home';
import { ENTRY, entryDelay, rv } from './motionAttrs';
import { MyHealthCarousel } from './MyHealthCarousel';
import { MyHealthPhone } from './MyHealthPhone';

const SECTION_ID = 'myhealth';

/** "Your health, in one record." A row of six My Health app screens with arrows and a counter. */
export function MyHealthShowcase() {
  const count = myHealth.features.length;
  return (
    <section className="mh mh-pastel" id={SECTION_ID} aria-labelledby="mh-h" data-carousel-ready="">
      <div className="mh-head">
        <div>
          <SplitHeading className="mh-h" id="mh-h" tabIndex={-1} text={myHealth.title} />
          <p className="mh-lead neo-enter" style={entryDelay(ENTRY.myHealthLead)}>
            {myHealth.lead}
          </p>
        </div>
      </div>
      <div
        className="mh-rail"
        role="region"
        aria-roledescription="carousel"
        aria-label="My Health features"
      >
        <div className="mh-nav">
          <span className="mh-counter" aria-hidden="true">
            <b>01</b>
            <span>{` / ${String(count).padStart(2, '0')}`}</span>
          </span>
          <button
            type="button"
            className="mh-btn mh-prev"
            aria-controls="mh-track"
            aria-label="Previous feature"
            disabled
          >
            <SlIcon name="chevron_right" flip />
          </button>
          <button
            type="button"
            className="mh-btn mh-next"
            aria-controls="mh-track"
            aria-label="Next feature"
          >
            <SlIcon name="chevron_right" />
          </button>
        </div>
        <p className="mh-status" aria-live="polite" aria-atomic="true" />
        <ul className="mh-track" id="mh-track" tabIndex={0}>
          {myHealth.features.map((f, i) => (
            <li
              key={f.id}
              className={i === 0 ? 'mh-card is-active' : 'mh-card'}
              id={f.id}
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}: ${f.title}`}
            >
              <div className="mh-card-copy">
                <h3 className="mh-ct">{f.title}</h3>
                <p className="mh-cd">{f.desc}</p>
              </div>
              <MyHealthPhone name={f.id.replace(/^mh-/, '')} />
            </li>
          ))}
        </ul>
      </div>
      <p className="mh-bottom" {...rv(0)}>
        {myHealth.bottom}
      </p>
      <MyHealthCarousel sectionId={SECTION_ID} />
    </section>
  );
}
