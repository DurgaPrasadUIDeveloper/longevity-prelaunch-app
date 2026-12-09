'use client';

import { useState } from 'react';
import { InlineIcon } from '@/components/ui/InlineIcon';
import { RULES } from '@/data/booking/rules';
import { horizonList, horizons } from '@/data/horizons';
import { useAddToVisit } from '@/hooks/useAddToVisit';
import { useBookingUI } from '@/hooks/useBookingUI';
import { inr } from '@/lib/booking/rules';
import type { HorizonId } from '@/types/content';

interface HorizonBookerProps {
  start: HorizonId;
}

/** The "Book your Horizon" drawer body (opened by ?h=): which Horizon, the meal, and add. */
export function HorizonBooker({ start }: HorizonBookerProps) {
  const [id, setId] = useState<HorizonId>(start);
  const [meal, setMeal] = useState(true);
  const add = useAddToVisit();
  const { setDrawerOpen } = useBookingUI();
  const h = horizons[id];
  return (
    <>
      <div className="who">
        {horizonList.map((x) => (
          <button
            key={x.id}
            data-h={x.id}
            className={x.id === id ? 'on' : ''}
            onClick={() => setId(x.id)}
          >
            {x.audience}
          </button>
        ))}
      </div>
      <div className="pk">
        <h2 className="pk-h">{h.name}</h2>
        <p className="pk-sub">{[...('ages' in h ? [h.ages] : []), ...h.tags].join(' · ')}</p>
        <p className="fast">
          <InlineIcon name="info" />
          <span>You choose the date and arrival time at checkout.</span>
        </p>
        <p className="fast">
          <InlineIcon name="info" />
          <span>{RULES.fasting}</span>
        </p>
        <label className="chk">
          <input
            type="checkbox"
            id="meal"
            checked={meal}
            onChange={(e) => setMeal(e.target.checked)}
          />
          <div>
            <b>Have a meal with your visit</b>
            <span>
              Complimentary with your Horizon. We prepare it for the time you finish (for a 6:00 PM
              arrival it is served before 7:45 PM).
            </span>
          </div>
        </label>
        <div className="pk-foot">
          <span>
            <span className="price">{inr(h.price)}</span> <s className="meta">{inr(h.list)}</s>
          </span>
          <button
            className="btn"
            id="hgo"
            onClick={() => {
              setDrawerOpen(false);
              add.horizon(h, meal, `${h.name} added. Choose the date and time at checkout.`);
            }}
          >
            Add to your visit
          </button>
        </div>
        <p className="note">
          {`One place for each person. For family members, add a Horizon for each person; you give their names at checkout. ${RULES.change}`}
        </p>
      </div>
    </>
  );
}
