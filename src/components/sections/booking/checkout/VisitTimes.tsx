'use client';

import { useEffect, useRef, useState } from 'react';
import { therapyById } from '@/data/booking/therapies';
import { hzTaken } from '@/lib/booking/availability';
import { cart } from '@/lib/booking/cart';
import {
  hzWait,
  hzWhen,
  hzs,
  needAddr,
  ownHz,
  placeSessions,
  whoOf,
  type DatedHorizon,
} from '@/lib/booking/checkout';
import { afterDraw, flashRow, fx } from '@/lib/booking/fx';
import { colFix } from '@/lib/booking/rules';
import { HZ_MIN, dayLabel, hzWin, label } from '@/lib/booking/time';
import type { CartItem, HorizonItem, SessionItem } from '@/types/booking';
import { HorizonPicker } from '../HorizonPicker';
import { SlotPicker } from '../SlotPicker';
import { CollectionAddress } from './CollectionAddress';
import { FastingSample } from './FastingSample';
import { LabWindow } from './LabWindow';
import { TimeRow } from './TimeRow';

interface VisitTimesProps {
  /** Your name as typed. */
  me: string;
}

type Mode = 'all' | 'each';
const MODES: readonly (readonly [Mode, string])[] = [
  ['all', 'Same time for everyone'],
  ['each', 'Separate times'],
];
const PLACES = [1, 2, 3, 4, 5, 6] as const;

/** A Horizon's day, window and place; "at the lounge" is preselected for the 8:00 window. */
function setHz(x: HorizonItem, day: string, m: number, place: number | undefined): void {
  Object.assign(x, { day, m, place });
  colFix(x);
  if (x.m === 0 && x.col == null && !x.fast) x.fast = 'lounge';
  x.when = hzWhen(x);
}

/**
 * Step 3: a window for each Horizon (or one for everyone), a time for each session (suggested after the
 * guest's Horizon), the fasting sample, the advanced tests' home collection and the collection address.
 */
export function VisitTimes({ me }: VisitTimesProps) {
  const box = useRef<HTMLDivElement>(null);
  const [openSt, setOpenSt] = useState<number | null>(null);
  const [autoHz, setAutoHz] = useState(false);
  const [timesSig, setTimesSig] = useState('');
  const [moveNote, setMoveNote] = useState<{ i: number; t: string } | null>(null);
  const [tmode, setTmode] = useState<Mode | null>(null);
  const [editAddr, setEditAddr] = useState(false);
  const [labDay, setLabDay] = useState<string | null>(null);
  /** The next Horizon picker opens without scrolling to it. */
  const quiet = useRef(false);

  // Sessions were placed again: save, and redraw the summary once this draw is done.
  useEffect(() => {
    if (!timesSig) return;
    cart.save();
    const t = setTimeout(() => cart.emit());
    return () => clearTimeout(t);
  }, [timesSig]);
  useEffect(() => {
    if (autoHz) quiet.current = true;
  }, [autoHz]);
  useEffect(() => {
    if (openSt == null) return;
    if (cart.items[openSt]?.type === 'horizon' && quiet.current) {
      quiet.current = false;
      return;
    }
    box.current?.querySelector('#stp')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [openSt]);

  const all = cart.items.map((it, i) => ({ it, i }));
  const H = all.filter((x): x is { it: HorizonItem; i: number } => x.it.type === 'horizon');
  const sessions = all.filter((x): x is { it: SessionItem; i: number } => x.it.type === 'session');
  if (!H.length && !sessions.length) return <div id="stimes" ref={box}></div>;

  const many = new Set([...H, ...sessions].map(({ it }) => whoOf(it, me))).size > 1;
  // The first Horizon's window picker opens by itself, once.
  let open = openSt;
  if (open == null && !autoHz) {
    const f = H.find(({ it }) => !it.day);
    if (f) {
      open = f.i;
      setOpenSt(f.i);
      setAutoHz(true);
    }
  }
  const tsig = placeSessions();
  if (tsig !== timesSig) setTimesSig(tsig);
  const byDay: Record<string, DatedHorizon[]> = {};
  hzs().forEach((h) => {
    if (h.day && h.place && h.m != null)
      (byDay[h.day] = byDay[h.day] || []).push(h as DatedHorizon);
  });
  const h0 = H[0]?.it;
  const allSame =
    H.length > 1 && H.every(({ it }) => it.day && it.place && it.day === h0.day && it.m === h0.m);
  // With more than one Horizon: one common window for everyone, or a window each.
  const mode: Mode | null =
    H.length < 2 ? null : (tmode ?? (H.some(({ it }) => it.day) && !allSame ? 'each' : 'all'));
  if (mode !== tmode) setTmode(mode);
  const oneWin = mode === 'all';
  if (oneWin && open != null && open !== H[0].i && H.some(({ i }) => i === open)) {
    open = H[0].i;
    setOpenSt(open);
  }

  const toggle = (i: number) => {
    setMoveNote(null);
    const next = open === i ? null : i;
    setOpenSt(next);
    afterDraw(() =>
      next != null
        ? fx(box.current?.querySelector('#stp'))
        : flashRow(`[data-st="${i}"]`, box.current),
    );
  };
  const nameOf = (it: CartItem) =>
    many ? (
      <>
        {`${it.name} `}
        <span className="pv-w">{whoOf(it, me)}</span>
      </>
    ) : (
      it.name
    );

  const picker = (): React.ReactNode => {
    if (open == null || !cart.items[open]) return null;
    const it = cart.items[open];
    if (it.type === 'horizon') {
      const others = hzs().filter((x) => x !== it);
      const group = oneWin && open === H[0].i;
      const fin = () => {
        const k = cart.items.indexOf(it);
        setOpenSt(null);
        setMoveNote(null);
        cart.emit();
        afterDraw(
          () => flashRow(`[data-st="${k}"]`, box.current) || flashRow('[data-st]', box.current),
        );
      };
      return (
        <HorizonPicker
          key={open}
          it={it}
          others={group ? [] : others}
          group={group ? H.length : 0}
          // The family row's Change moves everyone in that window together, to the free places of the new window.
          onPick={(day, m, place, places) => {
            setHz(it, day, m, place);
            const left: HorizonItem[] = [];
            if (group) {
              const used = new Set<number | null | undefined>([
                place,
                ...hzs()
                  .filter((x) => x.day === day && x.m === m && !others.includes(x) && x !== it)
                  .map((x) => x.place),
              ]);
              const tk = hzTaken(day, m);
              others.forEach((x, k) => {
                const f = places?.[k + 1] || PLACES.find((n) => !tk.has(n) && !used.has(n));
                if (f) {
                  used.add(f);
                  setHz(x, day, m, f);
                } else {
                  left.push(x);
                  Object.assign(x, { day: null, m: null, place: null });
                  delete x.col;
                  x.when = 'Date and arrival time chosen at checkout';
                }
              });
            }
            fin();
            // When the new window has too few places, say who was left out and open their picker.
            if (left.length) {
              const n = others.length + 1 - left.length;
              const who = left.map((x) => whoOf(x, me)).join(' and ');
              const i = cart.items.indexOf(left[0]);
              setMoveNote({
                i,
                t: `The ${hzWin(m)} window on ${dayLabel(day)} had places for ${n} of your ${others.length + 1} guests. Choose a window for ${who}.`,
              });
              setOpenSt(i);
            }
          }}
          onAll={
            group
              ? null
              : (day, m, places) => {
                  setHz(it, day, m, places[0]);
                  others.filter((x) => !x.day).forEach((x, k) => setHz(x, day, m, places[k + 1]));
                  fin();
                }
          }
        />
      );
    }
    const t = therapyById(it.id);
    if (!t) return null;
    const hz =
      hzs().find((h) => h.day && h.guest && h.guest === whoOf(it, me)) || hzs().find((h) => h.day);
    return (
      <SlotPicker
        key={open}
        therapy={t}
        cta="Use this time"
        day={('day' in it && it.day) || hz?.day}
        self={it}
        hz={ownHz(it)}
        onPick={(day, m) => {
          Object.assign(it, { day, m, when: `${dayLabel(day)}, ${label(m)}` });
          if (it.type === 'session') delete it.auto;
          const k = cart.items.indexOf(it);
          setOpenSt(null);
          cart.emit();
          afterDraw(() => flashRow(`[data-st="${k}"]`, box.current));
        }}
      />
    );
  };
  const row = (
    i: number,
    title: React.ReactNode,
    sub: string,
    set: boolean,
    action: string,
    extra?: string,
  ) => (
    <TimeRow
      key={i}
      i={i}
      title={title}
      sub={sub}
      extra={extra}
      set={set}
      action={action}
      open={open === i}
      note={moveNote && moveNote.i === i ? moveNote.t : undefined}
      onToggle={() => toggle(i)}
    >
      {open === i && picker()}
    </TimeRow>
  );

  const days = Object.keys(byDay).sort();
  return (
    <div id="stimes" ref={box}>
      <div className="pv">
        <p className="sub-h">Times</p>
        {H.length > 1 && (
          <div className="who-c tm" role="radiogroup" aria-label="Horizon times">
            {MODES.map(([k, t]) => (
              <button
                key={k}
                type="button"
                className={`chip${mode === k ? ' on' : ''}`}
                role="radio"
                aria-checked={mode === k}
                data-tm={k}
                onClick={() => {
                  if (mode === k) return;
                  const next = k === 'all' && !allSame ? H[0].i : null;
                  quiet.current = next != null && next !== open;
                  setTmode(k);
                  setMoveNote(null);
                  setOpenSt(next);
                  afterDraw(() => fx(box.current?.querySelector('.pv-row')));
                }}
              >
                {t}
              </button>
            ))}
          </div>
        )}
        {oneWin
          ? row(
              H[0].i,
              <>
                {'Horizon '}
                <span className="pv-w">{H.map(({ it }) => whoOf(it, me)).join(', ')}</span>
              </>,
              allSame && h0.day && h0.m != null
                ? `${dayLabel(h0.day)}, ${hzWin(h0.m)}`
                : `Choose one window for all ${H.length}`,
              allSame,
              allSame ? 'Change' : 'Choose',
            )
          : H.map(({ it, i }) => {
              const done = !!(it.day && it.place && it.m != null);
              return row(
                i,
                nameOf(it),
                done && it.day && it.m != null
                  ? `${dayLabel(it.day)}, ${hzWin(it.m)}`
                  : 'Choose a window',
                done,
                done ? 'Change' : 'Choose',
              );
            })}
        {sessions.map(({ it, i }) => {
          const h = ownHz(it);
          const inHz = !!h && it.day === h.day && it.m != null && it.m < h.m + HZ_MIN;
          return row(
            i,
            nameOf(it),
            it.day && it.m != null
              ? `${dayLabel(it.day)}, ${label(it.m)}`
              : hzWait(it)
                ? 'Set after the Horizon window'
                : 'Choose a time',
            !!it.day,
            it.day ? 'Change' : 'Choose',
            inHz && h
              ? `During ${h.name}: any pending tests and the consultation follow this session.`
              : undefined,
          );
        })}
        {H.some(({ it }) => it.day) && (
          <label className="meal-t">
            <input
              type="checkbox"
              data-meal=""
              checked={H.every(({ it }) => it.meal)}
              onChange={(e) => {
                hzs().forEach((x) => {
                  x.meal = e.target.checked;
                  if (x.day) x.when = hzWhen(x);
                });
                cart.emit();
              }}
            />
            {' Complimentary meal after the Horizon'}
          </label>
        )}
        {days.map((d) => (
          <FastingSample key={d} H={byDay[d]} many={days.length > 1} />
        ))}
        <LabWindow me={me} picked={labDay} onDay={setLabDay} />
        {needAddr() && <CollectionAddress edit={editAddr} setEdit={setEditAddr} />}
      </div>
    </div>
  );
}
