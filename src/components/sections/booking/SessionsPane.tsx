'use client';

import { useState } from 'react';
import { groups, therapies } from '@/data/booking/therapies';
import { useAddToVisit } from '@/hooks/useAddToVisit';
import { useBookingUI } from '@/hooks/useBookingUI';
import { inr } from '@/lib/booking/rules';
import { AddButton } from './AddButton';
import { CatalogueGroup } from './CatalogueGroup';
import { CatalogueRow } from './CatalogueRow';
import { EnquirePanel } from './EnquirePanel';
import { FilterChips } from './FilterChips';

interface SessionsPaneProps {
  hidden: boolean;
}

/** The Wellness sessions tab: sessions by group, each added without a time (or "Enquire"). */
export function SessionsPane({ hidden }: SessionsPaneProps) {
  const [g, setG] = useState('all');
  const add = useAddToVisit();
  const { openSide } = useBookingUI();
  return (
    <section
      className="pane"
      id="p-sessions"
      role="tabpanel"
      aria-labelledby="t-sessions"
      hidden={hidden}
    >
      <div className="wrap">
        <h2 className="ph2">Wellness sessions.</h2>
        <p className="pintro">
          Book a single session at the listed fee. Every session is supervised, and your care team
          checks it suits you before you start.
        </p>
        <FilterChips id="sChips" groups={groups} value={g} onChange={setG} />
      </div>
      <div className="wrap" id="sList">
        {groups.map((gr) => (
          <CatalogueGroup
            key={gr.id}
            id={gr.id}
            name={gr.name}
            line={gr.line}
            hidden={g !== 'all' && g !== gr.id}
          >
            {therapies
              .filter((t) => t.group === gr.id)
              .map((t) => (
                <CatalogueRow
                  key={t.id}
                  img={t.img}
                  name={t.name}
                  line={t.line}
                  price={
                    <>
                      <b>{t.fee ? inr(t.fee) : 'Fee on enquiry'}</b>
                      {t.fee ? 'a visit' : ''}
                    </>
                  }
                  action={
                    t.enq ? (
                      <button
                        className="btn sm ghost"
                        data-e={t.id}
                        onClick={() =>
                          openSide({ label: 'Enquire', content: <EnquirePanel t={t} /> })
                        }
                      >
                        Enquire
                      </button>
                    ) : (
                      <AddButton
                        type="session"
                        id={t.id}
                        className="btn sm"
                        data={{ 'data-t': t.id }}
                        onAdd={() => add.session(t)}
                      />
                    )
                  }
                />
              ))}
          </CatalogueGroup>
        ))}
      </div>
    </section>
  );
}
