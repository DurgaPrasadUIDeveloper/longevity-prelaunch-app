'use client';

import { useRef, useState } from 'react';
import { InlineIcon } from '@/components/ui/InlineIcon';
import { QS } from '@/data/booking/health-questions';
import { therapyById } from '@/data/booking/therapies';
import { flagged, hqPeople, readHQ, saveHQ, type HealthPerson } from '@/lib/booking/checkout';
import { afterDraw, flashRow, fx } from '@/lib/booking/fx';
import type { Answer } from '@/types/booking';

interface HealthCheckProps {
  /** Your name as typed (answers for you are kept under "__me"). */
  me: string;
}

const OPTS: readonly (readonly [Answer, string])[] = [
  ['no', 'No'],
  ['yes', 'Yes'],
  ['unsure', 'Not sure'],
];
const nameOf = (d: string) => therapyById(d)?.name || '';
const short = (q: string) =>
  QS[q][0]
    .replace(/^(Do you have|Have you had|Have you|Are you|Do you|Would it be) /, '')
    .replace(/\?.*$/, '');

/**
 * Health questions for wellness sessions, one set per person. Each person sees a short list with "None of
 * these apply" / "Some apply"; only "Some apply" shows the No / Yes / Not sure answers. Answers never stop
 * the booking: the lounge doctor reviews a flagged session before use.
 */
export function HealthCheck({ me }: HealthCheckProps) {
  const box = useRef<HTMLDivElement>(null);
  const [some, setSome] = useState<Record<string, boolean>>({});
  const P = hqPeople(me);
  if (!P.length) return <div id="hq" ref={box}></div>;
  const HQ = readHQ();
  const many = P.length > 1;
  const open = (k: string) => {
    setSome((s) => ({ ...s, [k]: true }));
    afterDraw(() => {
      const q = box.current?.querySelector(`[data-hq^="${CSS.escape(k)}|"]`);
      q?.closest('.hqb')
        ?.querySelectorAll('.hq-q, .hq-note')
        .forEach((x) => fx(x));
    });
  };
  const none = (p: HealthPerson) => {
    saveHQ({ ...readHQ(), [p.key]: Object.fromEntries(p.qs.map((q) => [q, 'no'])) });
    setSome((s) => {
      const n = { ...s };
      delete n[p.key];
      return n;
    });
    afterDraw(() => flashRow(`[data-hqedit="${CSS.escape(p.key)}"]`, box.current));
  };
  const answer = (el: HTMLButtonElement, key: string, q: string, v: Answer) => {
    const y = el.getBoundingClientRect().top;
    const all = readHQ();
    saveHQ({ ...all, [key]: { ...all[key], [q]: v } });
    const sel = `[data-hq="${CSS.escape(el.dataset.hq || '')}"]`;
    afterDraw(() => {
      const nb = box.current?.querySelector(sel);
      if (nb) scrollBy(0, nb.getBoundingClientRect().top - y);
    });
  };

  return (
    <div id="hq" ref={box}>
      <div className="hq">
        <p className="sub-h">Health check</p>
        <p className="hq-sos">
          If you have chest pain or severe difficulty breathing now, seek emergency care
          immediately.
        </p>
        {P.map((p) => {
          const A = HQ[p.key] || {};
          const f = flagged(p, HQ);
          const allNo = p.qs.every((q) => A[q] === 'no');
          const isSome = some[p.key] || p.qs.some((q) => A[q] && A[q] !== 'no');
          if (allNo && !isSome)
            return (
              <div className="hqb done" key={p.key}>
                <span>
                  <InlineIcon name="check_circle" />
                  <b>{many ? p.who : 'You'}</b>
                  {` · eligible for ${p.devs.map(nameOf).join(', ')}`}
                </span>
                <button
                  type="button"
                  className="linkbtn"
                  data-hqedit={p.key}
                  onClick={() => open(p.key)}
                >
                  Edit
                </button>
              </div>
            );
          return (
            <div className="hqb" key={p.key}>
              {many && <p className="hqb-n">{p.who}</p>}
              {isSome ? (
                <>
                  {p.qs.map((q) => (
                    <fieldset className="hq-q" key={q}>
                      <legend>{QS[q][0]}</legend>
                      <div className="seg" role="group">
                        {OPTS.map(([v, l]) => (
                          <button
                            key={v}
                            type="button"
                            data-hq={`${p.key}|${q}|${v}`}
                            aria-pressed={A[q] === v}
                            onClick={(e) => answer(e.currentTarget, p.key, q, v)}
                          >
                            {l}
                          </button>
                        ))}
                      </div>
                    </fieldset>
                  ))}
                  {f.length > 0 && (
                    <p className="hq-note">
                      <InlineIcon name="info" />
                      <span>{`Based on ${many ? p.who + "'s" : 'your'} answers, ${many ? 'they are' : "you're"} currently ineligible for ${f.map(nameOf).join(' and ')}. You can still book and pay. The lounge doctor reviews the answers in person before use and may suggest another session; if the doctor declines it, that session is refunded in full.`}</span>
                    </p>
                  )}
                </>
              ) : (
                <>
                  <ul className="hq-l">
                    {p.qs.map((q) => (
                      <li key={q}>{short(q)}</li>
                    ))}
                  </ul>
                  <div className="hqb-a">
                    <button
                      type="button"
                      className="btn sm"
                      data-none={p.key}
                      onClick={() => none(p)}
                    >
                      None of these apply
                    </button>
                    <button
                      type="button"
                      className="btn sm ghost"
                      data-some={p.key}
                      onClick={() => open(p.key)}
                    >
                      Some apply
                    </button>
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
