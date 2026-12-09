import type { ReactNode } from 'react';
import { horizonIntro, pathwayCards } from '@/data/home';
import { rv } from './motionAttrs';
import { PathwayCard } from './PathwayCard';

/**
 * "The Horizon Assessment." with the three pathway cards. The visit steps, "What you leave with" and the genetic
 * add-ons sit inside the same board on the static site (`children`), so the section styles reach them.
 */
export function HorizonIntro({ children }: { children: ReactNode }) {
  return (
    <section
      className="quiet-story da da-direct is-complete"
      id="quiet-story"
      aria-labelledby="quiet-title"
      data-assembly-phase="complete"
    >
      <div className="quiet-stage da-stage">
        <div className="da-board">
          <div className="horizon-overview" id="assess-h" tabIndex={-1}>
            <header className="horizon-introduction">
              <div className="da-opening">
                <h2 id="quiet-title" className="quiet-title" {...rv(0)}>
                  <span className="quiet-line">
                    <span>{horizonIntro.title}</span>
                  </span>
                </h2>
                <p className="quiet-subhead" {...rv(1)}>
                  {horizonIntro.subhead}
                </p>
              </div>
              <p className="quiet-body-one" {...rv(2)}>
                {horizonIntro.body}
              </p>
            </header>
            <div className="horizon-visual-stage">
              <div className="horizon-pathways" aria-label="Horizon assessment options">
                {pathwayCards.map((card, i) => (
                  <PathwayCard key={card.horizon} card={card} index={i} />
                ))}
              </div>
            </div>
          </div>
          {children}
        </div>
      </div>
    </section>
  );
}
