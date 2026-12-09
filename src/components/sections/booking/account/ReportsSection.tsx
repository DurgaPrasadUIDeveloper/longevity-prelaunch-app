'use client';

import { useRef } from 'react';
import { useAccount } from '@/hooks/useAccount';
import { removePreviousReport, uploadPreviousReports } from '@/lib/api/account';
import { count, mh, nameOf, reportsOf } from '@/lib/booking/account';
import { people, spacedMobile } from '@/lib/booking/rules';
import { docs } from '@/lib/booking/storage';
import { fmtDate } from '@/lib/booking/time';
import { ExtLink } from './ExtLink';
import { MrYodaLink } from './MrYodaLink';
import { MyOrderSteps } from './MyOrderSteps';
import { PeopleChips } from './PeopleChips';

/** Reports per person: Horizon reports, Mr Yoda test results, and previous reports added for the physician. */
export function ReportsSection() {
  const { u, mine, who } = useAccount();
  const file = useRef<HTMLInputElement>(null);
  const upFor = useRef('me');
  const R = reportsOf(mine, u);
  const D = docs.all();
  const P = people().filter((p) => who === 'all' || p.id === who);
  return (
    <>
      <section className="mh-card">
        <div>
          <p className="mh-k">My Health</p>
          <h2>Your results live in My Health.</h2>
          <p>
            {`Every report, what each result means, your plan and your care team, for you and your family. Sign in there with the same mobile number, +91 ${spacedMobile(u.mobile)}.`}
          </p>
        </div>
        <div className="mh-acts">
          <ExtLink href={mh('home')} cls="btn">
            Open My Health
          </ExtLink>
          <ExtLink href={mh('results')} cls="lk">
            Your results
          </ExtLink>
          <ExtLink href={mh('reports')} cls="lk">
            All reports
          </ExtLink>
        </div>
      </section>
      <PeopleChips
        label="Show reports for"
        cnt={(pid) => count(R.filter((r) => r.pid === pid && r.ready).length, 'ready', 'ready')}
      />
      {P.map((p) => {
        const rs = R.filter((r) => r.pid === p.id).sort((x, y) => +y.ready - +x.ready);
        const ds = D.filter((d) => d.pid === p.id);
        return (
          <section className="rp-g" key={p.id}>
            <div className="rp-gh">
              <h2>
                {p.me ? `${nameOf(p.id, u.name)} ` : nameOf(p.id, u.name)}
                {p.me && <span className="mute">(you)</span>}
              </h2>
              <button
                type="button"
                className="lk"
                data-up={p.id}
                onClick={() => {
                  upFor.current = p.id;
                  file.current?.click();
                }}
              >
                Add a previous report
              </button>
            </div>
            {rs.map((r) => (
              <div className={`rp${r.my ? ' rp-my' : ''}`} key={r.key}>
                <div>
                  <b>{r.name}</b>
                  {r.my && <span className="my-by">Fulfilled by Mr Yoda</span>}
                  <small>{r.sub}</small>
                  {r.my && <MyOrderSteps step={r.my.i} />}
                </div>
                <div className="rp-r">
                  <span className={`pill ${r.st[1]}`}>{r.st[0]}</span>
                  {r.ready && (
                    <ExtLink href={mh('reports', r.ref)} cls="lk" seen={r.key}>
                      View in My Health
                    </ExtLink>
                  )}
                  {r.my && <MrYodaLink bookingRef={r.ref} />}
                </div>
              </div>
            ))}
            {ds.map((d) => (
              <div className="rp" key={d.id}>
                <div>
                  <b>{d.name}</b>
                  <small>
                    {`Previous report · added ${fmtDate(d.added)} · ${(d.size / 1048576).toFixed(1)} MB. Your physician reads it before your visit.`}
                  </small>
                </div>
                <div className="rp-r">
                  <button
                    type="button"
                    className="lk"
                    data-doc-rm={d.id}
                    onClick={() => void removePreviousReport(d.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
            {!rs.length && !ds.length && (
              <p className="rp-e">
                No reports yet. A Horizon report appears here after the visit. You can add earlier
                reports for the physician to read.
              </p>
            )}
          </section>
        );
      })}
      <input
        type="file"
        id="up"
        ref={file}
        accept="application/pdf,image/*"
        multiple
        hidden
        onChange={(e) => {
          void uploadPreviousReports(upFor.current, [...(e.target.files || [])]);
        }}
      />
    </>
  );
}
