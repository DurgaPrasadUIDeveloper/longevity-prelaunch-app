import type { ReactNode } from 'react';
import type { PathwayKey } from '@/types/horizon';

interface BriefNoteProps {
  children: ReactNode;
  /** A pathway-specific note (kept as `data-horizon-content`). */
  pathway?: PathwayKey;
}

/** The small note under a grid of covered items. */
export function BriefNote({ children, pathway }: BriefNoteProps) {
  return (
    <p className="dd-brief-note" data-horizon-content={pathway}>
      {children}
    </p>
  );
}
