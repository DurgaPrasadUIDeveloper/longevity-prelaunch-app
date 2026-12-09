'use client';

import { useEffect, useRef } from 'react';
import { CssSizedImage } from '@/components/ui/CssSizedImage';
import { InlineIcon } from '@/components/ui/InlineIcon';
import { useBookingUI } from '@/hooks/useBookingUI';
import { usePanelEnter } from '@/hooks/usePanelEnter';
import type { HorizonId } from '@/types/content';
import { HorizonBooker } from './HorizonBooker';

interface HorizonDrawerProps {
  /** The Horizon it was opened for; null until first opened. */
  start: HorizonId | null;
}

/** The booking page's drawer and its backdrop; it books a Horizon when the page opens with ?h=. */
export function HorizonDrawer({ start }: HorizonDrawerProps) {
  const { drawerOpen, setDrawerOpen } = useBookingUI();
  const enter = usePanelEnter(drawerOpen);
  const panel = useRef<HTMLElement>(null);
  const x = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!drawerOpen) return;
    if (panel.current) panel.current.scrollTop = 0;
    x.current?.focus({ preventScroll: true });
  }, [drawerOpen]);
  const label = start ? 'Book your Horizon' : 'Book';
  return (
    <>
      <div className="sheet-bg" id="dbg" onClick={() => setDrawerOpen(false)}></div>
      <aside
        ref={panel}
        className={`drawer${enter ? ' enter' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label={label}
      >
        <div className="dtop">
          <p className="bar-t" id="dlab">
            {label}
          </p>
          <button
            ref={x}
            className="x"
            id="dx"
            aria-label="Close"
            onClick={() => setDrawerOpen(false)}
          >
            <InlineIcon name="close" />
          </button>
        </div>
        <CssSizedImage className="dph" id="dph" alt="" hidden />
        <div id="pick">{start && <HorizonBooker key={start} start={start} />}</div>
      </aside>
    </>
  );
}
