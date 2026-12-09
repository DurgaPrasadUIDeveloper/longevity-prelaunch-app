'use client';

import { useCallback, useEffect, useLayoutEffect, useRef } from 'react';
import { InlineIcon } from '@/components/ui/InlineIcon';
import type { Day } from '@/types/booking';

interface DayStripProps {
  days: readonly Day[];
  selected: string;
  onPick: (key: string) => void;
}

/** A horizontal strip of days with arrows for mouse users; the chosen day stays in view. */
export function DayStrip({ days, selected, onPick }: DayStripProps) {
  const strip = useRef<HTMLDivElement>(null);
  const prev = useRef<HTMLButtonElement>(null);
  const next = useRef<HTMLButtonElement>(null);

  const sync = useCallback(() => {
    const el = strip.current;
    if (!el) return;
    prev.current?.classList.toggle('off', el.scrollLeft <= 2);
    next.current?.classList.toggle('off', el.scrollLeft + el.clientWidth >= el.scrollWidth - 2);
  }, []);

  useLayoutEffect(() => {
    const el = strip.current;
    const on = el?.querySelector<HTMLElement>('.day.on');
    if (el && on) {
      const x = on.offsetLeft - el.offsetLeft;
      if (x < el.scrollLeft) el.scrollLeft = x - 40;
      else if (x + on.offsetWidth > el.scrollLeft + el.clientWidth)
        el.scrollLeft = x + on.offsetWidth - el.clientWidth + 40;
    }
    sync();
    const raf = requestAnimationFrame(sync);
    return () => cancelAnimationFrame(raf);
  }, [selected, sync]);

  useEffect(() => {
    addEventListener('resize', sync);
    return () => removeEventListener('resize', sync);
  }, [sync]);

  const by = () => Math.max(132, (strip.current?.clientWidth || 0) - 96);
  return (
    <div className="dwrap">
      <button
        ref={prev}
        type="button"
        className="dnav prev"
        tabIndex={-1}
        aria-hidden="true"
        onClick={() => strip.current?.scrollBy({ left: -by(), behavior: 'smooth' })}
      >
        <InlineIcon name="arrow_forward" />
      </button>
      <div ref={strip} className="days" onScroll={sync}>
        {days.map((d) => (
          <button
            key={d.key}
            type="button"
            className={`day ${d.key === selected ? 'on' : ''}`}
            onClick={() => onPick(d.key)}
          >
            <small>{d.dow}</small>
            <strong>{d.d}</strong>
            <small>{d.mon}</small>
          </button>
        ))}
      </div>
      <button
        ref={next}
        type="button"
        className="dnav next"
        tabIndex={-1}
        aria-hidden="true"
        onClick={() => strip.current?.scrollBy({ left: by(), behavior: 'smooth' })}
      >
        <InlineIcon name="arrow_forward" />
      </button>
    </div>
  );
}
