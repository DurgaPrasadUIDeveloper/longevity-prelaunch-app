'use client';

import { useLayoutEffect, useRef } from 'react';
import { InlineIcon } from '@/components/ui/InlineIcon';
import { cart } from '@/lib/booking/cart';
import { colDayOf, colWins, hzWhen, hzs, type DatedHorizon } from '@/lib/booking/checkout';
import { afterDraw, fx } from '@/lib/booking/fx';
import { colTxt, dayLabel, days } from '@/lib/booking/time';

interface FastingSampleProps {
  /** The Horizons on one day (one home visit for everyone). */
  H: DatedHorizon[];
  /** More than one Horizon day: the heading names the day. */
  many: boolean;
}

/**
 * The fasting blood sample for the Horizons on one day: collected at home on the Horizon day or any day
 * before it (30-minute windows from 6:00 to 9:30 AM, ending before arrival), at the lounge for the 8:00
 * window, or skipped.
 */
export function FastingSample({ H, many }: FastingSampleProps) {
  const box = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  // Keep the chosen collection day in view (every redraw, as on the static page).
  useLayoutEffect(() => {
    const x = strip.current;
    const on = x?.querySelector<HTMLElement>('.on');
    if (x && on) x.scrollLeft = on.offsetLeft - x.clientWidth + on.offsetWidth + 24;
  });

  const first = H.reduce((a, b) => (b.m < a.m ? b : a));
  const hd = H[0].day;
  const early = H.every((h) => h.m === 0);
  const cd = (H.every((h) => colDayOf(h) === colDayOf(H[0])) ? colDayOf(H[0]) : hd) || hd;
  const W = colWins(first, cd);
  const ds = days().filter((d) => d.key <= hd);
  const cur = H.every((h) => h.col === H[0].col) ? H[0].col : null;
  const lounge = H.every((h) => h.fast === 'lounge');
  const skip = H.every((h) => h.fast === 'skip');

  const grp = () => hzs().filter((h) => h.day === hd && h.place);
  const done = (sel: string) => {
    cart.emit();
    afterDraw(() => fx(box.current?.querySelector(sel), 'yl-pop'));
  };
  const pickDay = (k: string) => {
    grp().forEach((h) => {
      if (k === hd) delete h.colDay;
      else h.colDay = k;
      if (h.fast === 'lounge' && k !== hd) delete h.fast;
      if (h.col != null && k === hd && h.col + 30 > 480 + (h.m ?? 0)) delete h.col;
      h.when = hzWhen(h);
    });
    done(`[data-colday="${hd}|${k}"]`);
  };
  const pick = (t: string) => {
    grp().forEach((h) => {
      if (t === 'lounge' || t === 'skip') {
        h.fast = t;
        delete h.col;
        delete h.colDay;
      } else if (t === 'unskip') {
        if (h.m === 0) h.fast = 'lounge';
        else delete h.fast;
      } else {
        h.col = +t;
        delete h.fast;
      }
      h.when = hzWhen(h);
    });
    done(t === 'skip' ? '.col-skip' : `[data-col="${hd}|${t}"]`);
  };

  const head = (
    <p className="col-h">
      {`Fasting blood sample${many ? ` · Horizon on ${dayLabel(hd)}` : ''}`}
      <small>
        {skip
          ? 'Skipped'
          : `${H.length > 1 ? 'One home visit for everyone, on' : 'Collected at home on'} your Horizon day or any day before it${early ? ', or at the lounge when you arrive' : ''}`}
      </small>
    </p>
  );
  if (skip)
    return (
      <div className="col-row" ref={box}>
        {head}
        <p className="warn col-skip">
          <InlineIcon name="info" />
          <span>Some results need the fasting sample, so they will not be in your report.</span>
          <button
            type="button"
            className="linkbtn"
            data-col={`${hd}|unskip`}
            onClick={() => pick('unskip')}
          >
            Add it back
          </button>
        </p>
      </div>
    );
  const sum =
    cur != null
      ? `Home collection on ${dayLabel(cd)}, ${colTxt(cur)}`
      : lounge
        ? `At the lounge on ${dayLabel(hd)}, when your Horizon starts`
        : '';
  const atLounge = early && cd === hd;
  return (
    <div className="col-row" ref={box}>
      {head}
      <div className="pk">
        <p className="lab">Collection day</p>
        <div className="days col-days" ref={strip}>
          {ds.map((d) => (
            <button
              key={d.key}
              type="button"
              className={`day${d.key === cd ? ' on' : ''}`}
              data-colday={`${hd}|${d.key}`}
              aria-pressed={d.key === cd}
              onClick={() => pickDay(d.key)}
            >
              <small>{d.dow}</small>
              <strong>{d.d}</strong>
              <small>{d.mon}</small>
            </button>
          ))}
        </div>
        <p className="lab">{`${dayLabel(cd)}${cd === hd ? ', your Horizon day' : ''}`}</p>
        {W.length || atLounge ? (
          <div className="times col-times">
            {atLounge && (
              <button
                type="button"
                className={`time${lounge ? ' on' : ''}`}
                data-col={`${hd}|lounge`}
                aria-pressed={lounge}
                onClick={() => pick('lounge')}
              >
                At the lounge
              </button>
            )}
            {W.map((w) => (
              <button
                key={w.t}
                type="button"
                className={`time${cur === w.t ? ' on' : ''}`}
                data-col={`${hd}|${w.t}`}
                disabled={w.off}
                aria-pressed={cur === w.t}
                onClick={() => pick(String(w.t))}
              >
                {colTxt(w.t)}
              </button>
            ))}
          </div>
        ) : (
          <p className="meta">
            No home collection window before this arrival time. Choose an earlier day.
          </p>
        )}
      </div>
      {sum && (
        <p className="meta col-sum">
          <InlineIcon name="check_circle" />
          {sum}
        </p>
      )}
      <p className="col-skip-w">
        <button
          type="button"
          className="linkbtn col-skip"
          data-col={`${hd}|skip`}
          onClick={() => pick('skip')}
        >
          Skip the fasting sample
        </button>
      </p>
    </div>
  );
}
