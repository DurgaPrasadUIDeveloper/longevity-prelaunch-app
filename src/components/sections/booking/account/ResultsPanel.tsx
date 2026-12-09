'use client';

import { useAccount } from '@/hooks/useAccount';
import { MY_STEPS, mh, reportsOf, type ReportRow } from '@/lib/booking/account';
import { person } from '@/lib/booking/rules';
import { ExtLink } from './ExtLink';
import { JxIcon } from './JxIcon';

const forP = (r: ReportRow) => {
  const p = person(r.pid);
  return p && !p.me ? p.name + ' · ' : '';
};

/** Results on the overview: the three newest reports, with the Mr Yoda status as four bars. */
export function ResultsPanel() {
  const { u, mine } = useAccount();
  const R = reportsOf(mine, u)
    .sort((x, y) => +y.ready - +x.ready)
    .slice(0, 3);
  return (
    <section className="jx-pan">
      <div className="jx-ph2">
        <h2>Results</h2>
        <div className="jx-lks">
          <a className="jx-l" href="#reports">
            All reports
            <JxIcon name="arr" />
          </a>
          <ExtLink href={mh('home')} cls="jx-l">
            Open My Health
            <JxIcon name="ext" />
          </ExtLink>
        </div>
      </div>
      {R.length ? (
        R.map((r) => (
          <div className="jx-rp" key={r.key}>
            <div>
              <b>{r.name}</b>
              <small>
                {`${forP(r)}${r.my ? `Mr Yoda lab · ${r.ready ? 'report ready' : 'results in about 4 weeks'}` : r.ready ? r.sub : r.sub.split('. ')[0]}`}
              </small>
            </div>
            <span className="jx-rr">
              {r.my && !r.ready ? (
                <span
                  className="jx-bars"
                  role="img"
                  aria-label={`${MY_STEPS[r.my.i]}, step ${r.my.i + 1} of 4`}
                >
                  {[0, 1, 2, 3].map((j) => (
                    <i key={j} className={j > (r.my?.i ?? 0) ? 'o' : undefined}></i>
                  ))}
                </span>
              ) : (
                <span className={`pill ${r.st[1]}`}>{r.st[0]}</span>
              )}
              {r.ready && (
                <ExtLink href={mh('reports', r.ref)} cls="jx-l" seen={r.key}>
                  View
                  <JxIcon name="ext" />
                </ExtLink>
              )}
            </span>
          </div>
        ))
      ) : (
        <p className="jx-e">
          No results yet. A Horizon report appears here after your visit, and opens in My Health.
        </p>
      )}
    </section>
  );
}
