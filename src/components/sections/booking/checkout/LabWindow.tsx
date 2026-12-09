'use client';

import { useRef } from 'react';
import { cart } from '@/lib/booking/cart';
import { hzs, labs, many0, whoOf } from '@/lib/booking/checkout';
import { afterDraw, fx } from '@/lib/booking/fx';
import { LAB_WINS, dayLabel, days, keyOf, labTxt } from '@/lib/booking/time';

interface LabWindowProps {
  /** Your name as typed. */
  me: string;
  /** The day the guest looked at, once they tapped one. */
  picked: string | null;
  onDay: (key: string) => void;
}

/** Advanced tests: one home collection for everyone's tests, in a preferred 2-hour window. */
export function LabWindow({ me, picked, onDay }: LabWindowProps) {
  const box = useRef<HTMLDivElement>(null);
  const L = labs();
  if (!L.length) return null;
  const ds = days();
  const same = L.every((x) => x.labDay === L[0].labDay && x.labWin === L[0].labWin);
  const cur = same
    ? { labDay: L[0].labDay, labWin: L[0].labWin }
    : { labDay: undefined, labWin: undefined };
  const labDay = picked ?? (cur.labDay || hzs().find((h) => h.day && h.place)?.day || ds[0].key);
  const who = [...new Set(L.map((x) => whoOf(x, me)))];
  const now = new Date();
  const past = (t: number) =>
    labDay === keyOf(now) && t <= now.getHours() * 60 + now.getMinutes() + 60;
  const on = (t: number) => cur.labDay === labDay && cur.labWin === t;
  const pick = (t: number) => {
    labs().forEach((it) => {
      it.labDay = labDay;
      it.labWin = t;
      it.when = `${dayLabel(labDay)}, ${labTxt(t)} · home collection`;
    });
    cart.emit();
    afterDraw(() => fx(box.current?.querySelector(`[data-labwin="${t}"]`), 'yl-pop'));
  };

  return (
    <div className="col-row" ref={box}>
      <p className="col-h">
        Advanced tests · home collection
        <small>{`${L.map((x) => x.name).join(', ')}${who.length > 1 || many0() ? ' · ' + who.join(', ') : ''}`}</small>
      </p>
      <div className="pk">
        <div className="days lab-days">
          {ds.map((d) => (
            <button
              key={d.key}
              type="button"
              className={`day${d.key === labDay ? ' on' : ''}`}
              data-labday={d.key}
              onClick={() => {
                onDay(d.key);
                afterDraw(() =>
                  fx(box.current?.querySelector('[data-labwin]')?.parentElement, 'yl-fade'),
                );
              }}
            >
              <small>{d.dow}</small>
              <strong>{d.d}</strong>
              <small>{d.mon}</small>
            </button>
          ))}
        </div>
        <div className="times col-times">
          {LAB_WINS.map((t) => (
            <button
              key={t}
              type="button"
              className={`time${on(t) ? ' on' : ''}`}
              data-labwin={t}
              disabled={past(t)}
              aria-pressed={on(t)}
              onClick={() => pick(t)}
            >
              {labTxt(t)}
            </button>
          ))}
        </div>
      </div>
      <p className="meta lab-n">Preferred window. Mr Yoda confirms the exact time after booking.</p>
    </div>
  );
}
