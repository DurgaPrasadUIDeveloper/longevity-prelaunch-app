'use client';

import { useState } from 'react';
import { InlineIcon } from '@/components/ui/InlineIcon';
import { clinGroups } from '@/data/booking/clinical';
import { useAddToVisit } from '@/hooks/useAddToVisit';
import { inr } from '@/lib/booking/rules';
import type { Clinical } from '@/types/booking';

interface ClinicalPanelProps {
  c: Clinical;
}

const priceTxt = (p: number | null) => (p == null ? 'At consultation' : inr(p));

/** Side panel body for a treatment: its options, how it works, and "Request a consultation". */
export function ClinicalPanel({ c }: ClinicalPanelProps) {
  const add = useAddToVisit();
  const [o, setO] = useState(0);
  const g = clinGroups.find((x) => x.id === c.g);
  const how = [
    'Request a consultation. There is no charge now.',
    `We call you to set a time with the ${c.g === 'skin' ? 'dermatologist' : 'clinician'}.`,
    'Your clinician checks the treatment suits you, then confirms the plan, fee and visits.',
    'Prices exclude GST.',
  ];
  return (
    <>
      <div className="pdr-b">
        <h2>{c.name}</h2>
        <p className="ln2">{c.line}</p>
        <div className="opts">
          {c.opts.map((x, i) => (
            <label key={x.name} className="chk">
              <input
                type="radio"
                name="copt"
                value={i}
                checked={o === i}
                onChange={() => setO(i)}
              />
              <div>
                <b>{x.name}</b>
                {x.line && <span>{x.line}</span>}
              </div>
              <span className="p">{priceTxt(x.price)}</span>
            </label>
          ))}
        </div>
        <h4>How it works</h4>
        <ul className="how">
          {how.map((t) => (
            <li key={t}>
              <InlineIcon name="check" />
              {t}
            </li>
          ))}
        </ul>
      </div>
      <div className="pdr-f">
        <span>
          <span className="price" data-p="">
            {priceTxt(c.opts[o].price)}
          </span>
          <small>{g?.name}</small>
        </span>
        <button
          className="btn"
          type="button"
          data-go=""
          onClick={() => {
            const x = c.opts[o];
            add.request({
              id: 'clin-' + c.id,
              opt: x.name,
              name: c.name,
              fee: x.price,
              when: `${x.name}${x.price != null ? ' · ' + inr(x.price) : ''} · consultation request`,
            });
          }}
        >
          Request a consultation
        </button>
      </div>
    </>
  );
}
