'use client';

import { useState } from 'react';
import { clinGroups, clinical, fromOf } from '@/data/booking/clinical';
import { useBookingUI } from '@/hooks/useBookingUI';
import { inr } from '@/lib/booking/rules';
import { CatalogueGroup } from './CatalogueGroup';
import { ClinicalPanel } from './ClinicalPanel';
import { FilterChips } from './FilterChips';

interface ClinicalPaneProps {
  hidden: boolean;
}

/** The Treatments tab: each treatment opens its options in the side panel. */
export function ClinicalPane({ hidden }: ClinicalPaneProps) {
  const [g, setG] = useState('all');
  const { openSide } = useBookingUI();
  return (
    <section
      className="pane"
      id="p-clinical"
      role="tabpanel"
      aria-labelledby="t-clinical"
      hidden={hidden}
    >
      <div className="wrap">
        <h2 className="ph2">Treatments.</h2>
        <p className="pintro">
          Choose a treatment to request a consultation. There is no charge now: your clinician
          confirms it suits you, then the plan, fee and times.
        </p>
        <FilterChips id="cChips" groups={clinGroups} value={g} onChange={setG} />
      </div>
      <div className="wrap" id="cList">
        {clinGroups.map((gr) => (
          <CatalogueGroup
            key={gr.id}
            id={gr.id}
            name={gr.name}
            line={gr.line}
            hidden={g !== 'all' && g !== gr.id}
          >
            {clinical
              .filter((c) => c.g === gr.id)
              .map((c) => {
                const f = fromOf(c);
                return (
                  <div key={c.id} className="r2 noimg">
                    <div className="tx">
                      <h4>{c.name}</h4>
                      <p className="ln">{c.line}</p>
                    </div>
                    <p className="pr2 c">
                      {f == null ? (
                        <b>Fee at consultation</b>
                      ) : (
                        <>
                          {c.opts.length > 1 ? 'From ' : ''}
                          <b>{inr(f)}</b>
                        </>
                      )}
                    </p>
                    <button
                      className="btn sm ghost"
                      data-c={c.id}
                      onClick={() =>
                        openSide({
                          label: 'Clinical programme',
                          content: <ClinicalPanel key={c.id} c={c} />,
                        })
                      }
                    >
                      View options
                    </button>
                  </div>
                );
              })}
          </CatalogueGroup>
        ))}
      </div>
    </section>
  );
}
