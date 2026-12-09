'use client';

import { useState } from 'react';
import { InlineIcon } from '@/components/ui/InlineIcon';
import { holdHorizonPlaces } from '@/lib/api/availability';
import { hzTaken, type OwnPlace } from '@/lib/booking/availability';
import { ARRIVALS, days as bookableDays, gone, hzWin } from '@/lib/booking/time';
import type { HorizonItem } from '@/types/booking';
import { DayStrip } from './DayStrip';

const PLACES = [1, 2, 3, 4, 5, 6] as const;

interface HorizonPickerProps {
  it: HorizonItem;
  /** Other Horizons in the visit: their places show as held. */
  others?: readonly HorizonItem[];
  /** A saved booking's own place, left out of "taken". */
  own?: OwnPlace;
  /** places: all the places when picking for a group. */
  onPick: (day: string, m: number, place: number, places: number[] | null) => void;
  /** "Same window for all": this place plus the next free ones for the Horizons without a time. */
  onAll?: ((day: string, m: number, places: number[]) => void) | null;
  /** One window for n guests: the footer takes n places together. */
  group?: number;
}

/**
 * Horizon picker: a date, then the five 150-minute windows with numbered places 1 to 6 as dots. Taken
 * places are greyed; places held by other guests in this visit show as held.
 */
export function HorizonPicker({
  it,
  others = [],
  own,
  onPick,
  onAll,
  group = 0,
}: HorizonPickerProps) {
  const ds = bookableDays();
  const pend = others.filter((x) => !x.day);
  const [day, setDay] = useState(() =>
    ds.some((d) => d.key === it.day) ? (it.day as string) : ds[0].key,
  );
  const [sel, setSel] = useState<{ m: number; p: number } | null>(() =>
    it.day === day && it.place && it.m != null ? { m: it.m, p: it.place } : null,
  );
  const [faded, setFaded] = useState(false);
  // The "Place n selected" bar slides in only when it moves to a new window.
  const [slide, setSlide] = useState(false);

  const freeIn = (m: number) => {
    const T = hzTaken(day, m, own);
    const held = others.filter((x) => x.day === day && x.m === m && x.place).map((x) => x.place);
    return PLACES.filter((p) => !T.has(p) && !held.includes(p));
  };

  const use = (m: number, places: number[]) => void holdHorizonPlaces({ day, m, places });

  return (
    <div className="pk hzp">
      <p className="lab lab-d">Choose a date</p>
      <DayStrip
        days={ds}
        selected={day}
        onPick={(k) => {
          setDay(k);
          setSel(null);
          setFaded(true);
        }}
      />
      <p className="lab" style={{ marginTop: 20 }}>
        Choose a window and a place
      </p>
      <p className="hz-legend">
        <span>
          <i className="dt" />
          Available
        </span>
        <span>
          <i className="dt on" />
          Selected
        </span>
        <span>
          <i className="dt off" />
          Taken
        </span>
        {others.length > 0 && (
          <span>
            <i className="dt held" />
            Your guests
          </span>
        )}
      </p>
      <div key={day} className={`wins${faded ? ' yl-fade' : ''}`}>
        {ARRIVALS.map((m) => {
          const g = gone(day, m);
          const T = hzTaken(day, m, own);
          const free = g ? [] : freeIn(m);
          const on = !!sel && sel.m === m;
          let foot = null;
          if (on && sel) {
            const rest = free.filter((p) => p !== sel.p);
            const nxt = rest.filter((p) => p > sel.p).concat(rest.filter((p) => p < sel.p));
            const all =
              pend.length && onAll ? (
                nxt.length >= pend.length ? (
                  <button
                    type="button"
                    className="btn ghost sm"
                    onClick={() => {
                      const places = [sel.p, ...nxt.slice(0, pend.length)];
                      use(m, places);
                      onAll(day, m, places);
                    }}
                  >
                    {`Same window for all ${pend.length + 1}`}
                  </button>
                ) : (
                  <span className="win-n">
                    {`Only ${rest.length + 1} ${rest.length ? 'places' : 'place'} left here for ${pend.length + 1} guests`}
                  </span>
                )
              ) : null;
            const gp = group > 1 ? [sel.p, ...nxt.slice(0, group - 1)] : null;
            const short = !!gp && gp.length < group;
            foot = (
              <div className={`win-f${slide ? ' yl-in' : ''}`}>
                <span className="win-s">
                  <InlineIcon name="check_circle" />
                  {gp && !short
                    ? `Places ${gp.slice().sort().join(', ')} for your ${group} guests`
                    : `Place ${sel.p} selected`}
                </span>
                <div className="win-b">
                  {short ? (
                    <span className="win-n">
                      {`Only ${gp.length} ${gp.length > 1 ? 'places' : 'place'} left here for ${group} guests`}
                    </span>
                  ) : (
                    all
                  )}
                  <button
                    type="button"
                    className="btn sm"
                    disabled={short}
                    onClick={() => {
                      use(m, gp || [sel.p]);
                      onPick(day, m, sel.p, gp);
                    }}
                  >
                    {gp ? `Use for all ${group}` : 'Use this place'}
                  </button>
                </div>
              </div>
            );
          }
          return (
            <div key={m} className={`win ${on ? 'on' : ''} ${free.length ? '' : 'full'}`}>
              <div className="wt">
                <strong>{hzWin(m)}</strong>
                <small>
                  {g ? 'Time passed' : free.length ? `${free.length} of 6 places left` : 'Full'}
                </small>
              </div>
              <div className="dots" role="group" aria-label={`Places, ${hzWin(m)}`}>
                {PLACES.map((p) => {
                  const held = others.find((x) => x.day === day && x.m === m && x.place === p);
                  const off = g || T.has(p) || !!held;
                  const me = on && sel?.p === p;
                  const who = held ? held.guest || 'another guest' : '';
                  return (
                    <button
                      key={p}
                      type="button"
                      className={`dot ${me ? 'on' : ''} ${held ? 'held' : ''}`}
                      disabled={off}
                      aria-pressed={me}
                      aria-label={`Place ${p}${held ? ', held for ' + who + ' in this visit' : off ? ', taken' : ''}`}
                      title={held ? `Held for ${who.replace(/"/g, '')}` : undefined}
                      onClick={() => {
                        setSlide(!sel || sel.m !== m);
                        setSel({ m, p });
                      }}
                    >
                      {p}
                    </button>
                  );
                })}
              </div>
              {foot}
            </div>
          );
        })}
      </div>
    </div>
  );
}
