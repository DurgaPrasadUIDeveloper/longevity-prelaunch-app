'use client';

import Link from 'next/link';
import { CssSizedImage } from '@/components/ui/CssSizedImage';
import { InlineIcon } from '@/components/ui/InlineIcon';
import { HORIZON_CARD_IMG } from '@/data/booking/rules';
import type { Horizon } from '@/data/horizons';
import { useAddToVisit } from '@/hooks/useAddToVisit';
import { inr } from '@/lib/booking/rules';
import { routes } from '@/lib/routes';
import { AddButton } from './AddButton';

interface HorizonCardProps {
  h: Horizon;
}

/** "Horizon for Men / Women / Children" card on the booking page; the photo and name open its page. */
export function HorizonCard({ h }: HorizonCardProps) {
  const add = useAddToVisit();
  const more = routes.horizon[h.id];
  return (
    <article className="hc">
      <Link className="hc-ph" href={more} aria-label={`${h.name}: full details`}>
        <CssSizedImage src={HORIZON_CARD_IMG[h.id]} alt="" />
        <span className="hc-go" aria-hidden="true">
          <InlineIcon name="arrow_forward" />
        </span>
      </Link>
      <div className="bd">
        <h3>
          <Link href={more}>{h.name}</Link>
        </h3>
        <p>{[...(h.ages ? [h.ages] : []), ...h.tags].join(' · ')}</p>
        <p className="hc-tag">Founding offer</p>
        <div className="cfoot">
          <span>
            <span className="price">{inr(h.price)}</span>
            <s>{inr(h.list)}</s>
          </span>
          <AddButton type="horizon" id={h.id} className="btn sm" onAdd={() => add.horizon(h)} />
        </div>
      </div>
    </article>
  );
}
