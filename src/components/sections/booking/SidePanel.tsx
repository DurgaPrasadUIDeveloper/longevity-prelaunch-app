'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { InlineIcon } from '@/components/ui/InlineIcon';
import { usePanelEnter } from '@/hooks/usePanelEnter';

interface SidePanelProps {
  label: string;
  open: boolean;
  onClose: () => void;
  /** `.pdr-b` and `.pdr-f`. */
  children: ReactNode;
}

/** The side panel used by "Enquire" and the treatment options (ui.js `side()`). */
export function SidePanel({ label, open, onClose, children }: SidePanelProps) {
  const enter = usePanelEnter(open);
  const close = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (open) close.current?.focus();
  }, [open, label]);
  return (
    <>
      <div className="sheet-bg pbg" onClick={onClose} />
      <aside
        className={`pdr${enter ? ' enter' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label={label}
      >
        <div className="pdr-top">
          <p className="bar-t">{label}</p>
          <button ref={close} className="x" type="button" aria-label="Close" onClick={onClose}>
            <InlineIcon name="close" />
          </button>
        </div>
        {children}
      </aside>
    </>
  );
}
