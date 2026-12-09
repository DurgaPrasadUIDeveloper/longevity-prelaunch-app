'use client';

import { useEffect, useRef, type KeyboardEvent } from 'react';
import { TABS, type TabId } from '@/data/booking/rules';

interface BookingTabsProps {
  tab: TabId;
  onPick: (k: TabId, focus?: boolean) => void;
}

/** The booking page's tabs; when they run off the right edge (phones), a fade shows there are more. */
export function BookingTabs({ tab, onPick }: BookingTabsProps) {
  const wrap = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const tb = list.current;
    const tw = wrap.current;
    if (!tb || !tw) return;
    const upd = () =>
      tw.classList.toggle('tabs-more', tb.scrollLeft + tb.clientWidth < tb.scrollWidth - 4);
    tb.addEventListener('scroll', upd, { passive: true });
    addEventListener('resize', upd);
    upd();
    return () => {
      tb.removeEventListener('scroll', upd);
      removeEventListener('resize', upd);
    };
  }, []);
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const i = TABS.findIndex(([x]) => x === tab);
    onPick(TABS[(i + (e.key === 'ArrowRight' ? 1 : TABS.length - 1)) % TABS.length][0], true);
  };
  return (
    <div ref={wrap} className="tabs-w">
      <div
        ref={list}
        className="wrap tabs"
        role="tablist"
        aria-label="What to book"
        id="tabs"
        onKeyDown={onKeyDown}
      >
        {TABS.map(([k, t]) => (
          <button
            key={k}
            className="tab"
            role="tab"
            id={`t-${k}`}
            aria-controls={`p-${k}`}
            data-tab={k}
            aria-selected={k === tab}
            tabIndex={k === tab ? 0 : -1}
            onClick={() => onPick(k)}
          >
            {t}
          </button>
        ))}
      </div>
    </div>
  );
}
