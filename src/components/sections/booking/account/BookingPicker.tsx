'use client';

import { useEffect, useRef } from 'react';
import { therapyById } from '@/data/booking/therapies';
import { useAccount } from '@/hooks/useAccount';
import { changeTime, timedOf } from '@/lib/booking/account';
import type { Booking, HorizonItem } from '@/types/booking';
import { HorizonPicker } from '../HorizonPicker';
import { SlotPicker } from '../SlotPicker';

interface BookingPickerProps {
  b: Booking;
  /** The timed item's key. */
  tkey: string;
}

/** Change a booked time in place: the Horizon window picker or the session time picker. */
export function BookingPicker({ b, tkey }: BookingPickerProps) {
  const { setOpen, saveAll } = useAccount();
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const raf = requestAnimationFrame(() =>
      box.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }),
    );
    return () => cancelAnimationFrame(raf);
  }, []);
  const t = timedOf(b).find((x) => x.key === tkey);
  const it = b.items[+tkey];
  if (!t || !it) return <div className="pick" id="pick" ref={box}></div>;
  const done = (day: string, m: number, place?: number) => {
    changeTime(b, tkey, day, m, place);
    saveAll();
    setOpen(null);
  };
  const th = therapyById(t.tid);
  return (
    <div className="pick" id="pick" ref={box}>
      {it.type === 'horizon' ? (
        <HorizonPicker
          it={it}
          own={{ day: it.day ?? null, m: it.m ?? null, place: it.place }}
          others={b.items.filter(
            (x): x is HorizonItem & { paid: number } => x !== it && x.type === 'horizon',
          )}
          onPick={(day, m, place) => done(day, m, place)}
        />
      ) : (
        th && (
          <SlotPicker
            therapy={th}
            cta="Use this time"
            day={t.obj.day}
            onPick={(day, m) => done(day, m)}
          />
        )
      )}
    </div>
  );
}
