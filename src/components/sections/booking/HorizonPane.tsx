'use client';

import { CssSizedImage } from '@/components/ui/CssSizedImage';
import { InlineIcon } from '@/components/ui/InlineIcon';
import { RULES } from '@/data/booking/rules';
import { bookable, staySessions, therapyById } from '@/data/booking/therapies';
import { horizonList } from '@/data/horizons';
import { useAddToVisit } from '@/hooks/useAddToVisit';
import { inr } from '@/lib/booking/rules';
import type { Therapy } from '@/types/booking';
import { AddButton } from './AddButton';
import { HorizonCard } from './HorizonCard';

interface HorizonPaneProps {
  hidden: boolean;
  /** "See all sessions" switches to the sessions tab. */
  onAllSessions: () => void;
}

const rules = [
  RULES.fasting,
  RULES.change + ' ' + RULES.cancel,
  'A complimentary meal with your Horizon. Add tests from the Advanced tests tab.',
];
const stay = staySessions.map((id) => therapyById(id)).filter((t): t is Therapy => !!t);

/** The Horizon tab: the three assessments, the rules, and "Stay for a session". */
export function HorizonPane({ hidden, onAllSessions }: HorizonPaneProps) {
  const add = useAddToVisit();
  return (
    <section
      className="pane wrap"
      id="p-horizon"
      role="tabpanel"
      aria-labelledby="t-horizon"
      hidden={hidden}
    >
      <h2 className="ph2">Horizon assessment.</h2>
      <p className="pintro">
        CT imaging, heart and fitness tests and a full lab panel, read by one physician.
      </p>
      <div className="hz" id="hz">
        {horizonList.map((h) => (
          <HorizonCard key={h.id} h={h} />
        ))}
      </div>
      <ul className="rules" id="rules">
        {rules.map((t) => (
          <li key={t}>
            <InlineIcon name="info" />
            <span>{t}</span>
          </li>
        ))}
      </ul>
      <div className="stay">
        <div className="stay-ph">
          <CssSizedImage src="/assets/img/well-cinema-sauna-1200.webp" alt="" loading="lazy" />
        </div>
        <div>
          <h2 className="ph2">Stay for a session.</h2>
          <p className="pintro">
            Add a wellness session on the same day, after your assessment. Each session has its own
            time.
          </p>
          <ul className="stay-l" id="stayL">
            {stay.map((t) => (
              <li key={t.id}>
                {t.name}
                <span className="r">
                  <span>
                    <b>{inr(t.fee ?? 0)}</b>
                  </span>
                  <AddButton
                    type="session"
                    id={t.id}
                    className="btn sm ghost"
                    data={{ 'data-st': t.id }}
                    onAdd={() => add.session(t)}
                  />
                </span>
              </li>
            ))}
          </ul>
          <a
            className="btn"
            href="#sessions"
            id="stayGo"
            onClick={(e) => {
              e.preventDefault();
              onAllSessions();
            }}
          >
            {`See all ${bookable().length} sessions`}
          </a>
        </div>
      </div>
    </section>
  );
}
