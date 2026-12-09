'use client';

import { CssSizedImage } from '@/components/ui/CssSizedImage';
import { InlineIcon } from '@/components/ui/InlineIcon';
import { site } from '@/data/site';
import { useAddToVisit } from '@/hooks/useAddToVisit';
import { inr } from '@/lib/booking/rules';
import type { Therapy } from '@/types/booking';

interface EnquirePanelProps {
  t: Therapy;
}

/** Side panel body for a session booked through the care team ("Enquire"). */
export function EnquirePanel({ t }: EnquirePanelProps) {
  const add = useAddToVisit();
  return (
    <>
      <div className="pdr-b">
        <CssSizedImage className="pdr-ph" src={t.img} alt="" />
        <h2>{t.name}</h2>
        <p className="ln2">{t.line}</p>
        <p className="per">{t.fee ? inr(t.fee) + ' a visit' : 'Fee on enquiry'}</p>
        <h4>How it works</h4>
        <ul className="how">
          <li>
            <InlineIcon name="check" />
            Your care team arranges this session with you.
          </li>
          <li>
            <InlineIcon name="check" />
            Ask for a call back and we call you to choose a time.
          </li>
          <li>
            <InlineIcon name="check" />
            Or call us on <a href={site.phone.href}>{site.phone.label}</a>.
          </li>
        </ul>
      </div>
      <div className="pdr-f">
        <span>
          <span className="price">{t.fee ? inr(t.fee) : '—'}</span>
          <small>No charge now</small>
        </span>
        <button
          className="btn"
          type="button"
          data-go=""
          onClick={() =>
            add.request({
              id: 'enq-' + t.id,
              name: t.name,
              when: 'Session enquiry · we call you to choose a time',
            })
          }
        >
          Ask for a call back
        </button>
      </div>
    </>
  );
}
