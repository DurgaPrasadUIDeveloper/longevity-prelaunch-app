import { SplitHeading } from '@/components/ui/SplitHeading';
import { about } from '@/data/home';
import { ENTRY, entryDelay } from './motionAttrs';

/** "About Yoda Longevity." Story, mission and philosophy. */
export function About() {
  return (
    <section className="yl-about" id="about" aria-labelledby="about-title">
      <div className="yl-about-inner">
        <SplitHeading id="about-title" text={about.title} />
        <div className="yl-about-grid">
          {about.items.map((item, i) => (
            <article key={item.title} className="neo-enter" style={entryDelay(ENTRY.about(i))}>
              <h3>{item.title}</h3>
              <p className="ab-sub">{item.sub}</p>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
