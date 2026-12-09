'use client';

import { useState } from 'react';
import { taken } from '@/lib/booking/availability';
import { cart, type TimedSlot } from '@/lib/booking/cart';
import { inr } from '@/lib/booking/rules';
import { HZ_FREE, HZ_MIN, days as bookableDays, gone, label, times } from '@/lib/booking/time';
import type { CartItem, HorizonItem, Slot } from '@/types/booking';
import { DayStrip } from './DayStrip';

export interface PickerTherapy {
  id: string;
  name: string;
  /** Session minutes. */
  min: number;
  fee: number | null;
  block: number;
}

interface SlotPickerProps {
  therapy: PickerTherapy;
  cta: string;
  onPick: (day: string, m: number) => void;
  /** Start on this day when it can be booked. */
  day?: string | null;
  /** The item being changed (left out of its own clash checks). */
  self?: CartItem;
  /** This guest's own Horizon: sessions start from 90 minutes after its arrival. */
  hz?: (HorizonItem & { day: string; m: number }) | null;
  /** Own list of times per day (Horizon arrivals with places left) instead of the session's times. */
  slots?: ((day: string) => Slot[]) | null;
  /** Show the price next to the button (adding a new session from the booking page). */
  withPrice?: boolean;
}

/** Session time picker: days, then times stepping by the session's block. */
export function SlotPicker({
  therapy: t,
  cta,
  onPick,
  day: d0,
  self,
  hz,
  slots,
  withPrice,
}: SlotPickerProps) {
  const ds = bookableDays();
  const [day, setDay] = useState(() => (ds.some((d) => d.key === d0) ? (d0 as string) : ds[0].key));
  const [m, setM] = useState<number | null>(null);
  const fee = t.fee ?? 0;
  const price = cart.hasCard() ? Math.round(fee / 2) : fee;
  const hzBusy = (dd: string, sm: number) =>
    !!hz && hz.day === dd && sm < hz.m + HZ_FREE && hz.m < sm + t.min;
  const hzLate = (dd: string, sm: number) =>
    !!hz && hz.day === dd && sm >= hz.m + HZ_FREE && sm < hz.m + HZ_MIN;
  const sl = (): TimedSlot[] => cart.slots().filter((x) => x !== self);
  const late = m != null && hzLate(day, m);
  const ov =
    m != null
      ? sl().find((x) => x !== hz && x.day === day && m < x.m + x.dur && x.m < m + t.min)
      : undefined;
  const lead =
    hz && hz.day === day && !slots
      ? `Your ${hz.name} starts at ${label(hz.m)}. Sessions that day start from ${label(hz.m + HZ_FREE)}.`
      : '';

  return (
    <div className="pk">
      <h2 className="pk-h">{t.name}</h2>
      <p className="pk-sub">
        {`${inr(fee)} a visit${cart.hasCard() ? ` · ${inr(price)} with your card` : ''}`}
      </p>
      <p className="lab lab-d">Choose a date</p>
      <DayStrip
        days={ds}
        selected={day}
        onPick={(k) => {
          setDay(k);
          setM(null);
        }}
      />
      <p className="lab" style={{ marginTop: 20 }}>
        Choose a time
      </p>
      <p className="hz-lead" hidden={!lead}>
        {lead}
      </p>
      <div className="times">
        {(slots ? slots(day) : times(t)).map((s) => {
          const busy = hzBusy(day, s.m);
          const off =
            (slots
              ? s.off
              : taken(t.id, day, s.m) ||
                !!sl().find((x) => x.unit === t.id && x.day === day && x.m === s.m)) ||
            gone(day, s.m) ||
            busy;
          const over =
            !off && sl().find((x) => x.day === day && s.m < x.m + x.dur && x.m < s.m + t.min);
          return (
            <button
              key={s.m}
              type="button"
              className={`time ${m === s.m ? 'on' : ''} ${over ? 'ov' : ''} ${s.sub != null ? 'hz' : ''}`}
              disabled={off}
              aria-label={`${s.label}${s.sub ? ', ' + s.sub : ''}${busy ? ', during your Horizon tests' : off ? ', not available' : over ? ', overlaps your visit' : ''}`}
              onClick={() => setM(s.m)}
            >
              {s.label}
              {s.sub && <small>{s.sub}</small>}
            </button>
          );
        })}
      </div>
      <p className="warn" hidden={!(late || ov)}>
        {late && hz
          ? `This overlaps your ${hz.name} at ${label(hz.m)}. If you still want to book it, any tests or consultation still pending are done after this session.`
          : ov
            ? `This overlaps ${ov.name} at ${label(ov.m)}. Keep it only if it is for another guest.`
            : ''}
      </p>
      <div className="pk-foot">
        {withPrice ? <span className="price">{inr(price)}</span> : <span />}
        <button
          type="button"
          className="btn"
          disabled={m == null}
          onClick={() => m != null && onPick(day, m)}
        >
          {cta}
        </button>
      </div>
      <p className="note">
        Slots include time to reset the room. Your care team confirms suitability before the
        session.
      </p>
    </div>
  );
}
