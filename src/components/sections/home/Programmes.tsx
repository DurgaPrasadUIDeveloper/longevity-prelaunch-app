import Link from 'next/link';
import { SlIcon } from '@/components/ui/SlIcon';
import { SplitHeading } from '@/components/ui/SplitHeading';
import { programmes } from '@/data/home';
import { ENTRY, entryDelay } from './motionAttrs';
import { ProgrammeCard } from './ProgrammeCard';

/** "Your Horizon. Your next 90 days." Four programme cards, what every programme includes, and a booking link. */
export function Programmes() {
  return (
    <section className="pg" id="programs" aria-labelledby="pg-h">
      <div className="pg-wrap">
        <header className="pg-head">
          <SplitHeading
            className="pg-h"
            id="pg-h"
            tabIndex={-1}
            text={programmes.title}
            dataReveal="pg"
          />
          <p className="pg-intro neo-enter" data-pg="" style={entryDelay(ENTRY.programmesIntro)}>
            {programmes.intro}
          </p>
        </header>
        <ul className="pg-list">
          {programmes.items.map((item, i) => (
            <ProgrammeCard key={item.key} item={item} index={i} />
          ))}
        </ul>
        <div className="pg-foot" data-pg="">
          <div>
            <ul className="pg-incl" aria-label="Included in every programme">
              {programmes.includes.map((text) => (
                <li key={text}>
                  <SlIcon name="check_circle" />
                  {text}
                </li>
              ))}
            </ul>
            <p className="pg-note">{programmes.note}</p>
          </div>
          <Link className="pg-cta" id="open-register-programs" href={programmes.cta.href}>
            {programmes.cta.label}
            <SlIcon name="arrow_forward" />
          </Link>
        </div>
      </div>
    </section>
  );
}
