'use client';

import { InlineIcon } from '@/components/ui/InlineIcon';
import { cards } from '@/data/booking/cards';
import { useAddToVisit } from '@/hooks/useAddToVisit';
import { inr } from '@/lib/booking/rules';
import { AddButton } from './AddButton';
import { MemberCard } from './MemberCard';

interface MembershipPaneProps {
  hidden: boolean;
}

const perks = [
  'Half the fee on wellness sessions',
  'Half price on food at Yoda',
  'As many eligible visits as you like, for a year',
];

/** The Membership tab: the perks and the three cards. */
export function MembershipPane({ hidden }: MembershipPaneProps) {
  const add = useAddToVisit();
  return (
    <section
      className="pane"
      id="p-membership"
      role="tabpanel"
      aria-labelledby="t-membership"
      hidden={hidden}
    >
      <section className="mem">
        <div className="wrap">
          <h2>Membership.</h2>
          <p className="lead">
            One card, one year. Half the fee on wellness sessions, and half on food.
          </p>
          <div className="perks">
            {perks.map((p) => (
              <div key={p}>
                <InlineIcon name="check" />
                {p}
              </div>
            ))}
          </div>
          <div className="tiers">
            {cards.map((k) => (
              <div key={k.id} className="tier">
                <MemberCard id={k.id} name={k.name} tilt />
                <h3>{`${k.name} card`}</h3>
                <p>{`${k.who} · one year`}</p>
                <div className="row">
                  <span className="price">{inr(k.price)}</span>
                  <AddButton
                    type="card"
                    id={k.id}
                    className="btn bone sm"
                    onAdd={() => add.card(k)}
                  />
                </div>
              </div>
            ))}
          </div>
          <p className="mem-note">
            Member prices are for the people on the card: one person, two adults, or two adults and
            two children. Horizon assessments are not included. A clinician checks suitability for
            children on a family card.
          </p>
        </div>
      </section>
    </section>
  );
}
