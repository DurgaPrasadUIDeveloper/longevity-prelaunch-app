'use client';

import type { CSSProperties } from 'react';
import { SlIcon } from '@/components/ui/SlIcon';
import type { Programme } from '@/data/home';
import { useOpenProgramme } from './ProgrammeDialog';

interface ProgrammeCardProps {
  item: Programme;
  index: number;
}

/** One 90-day programme: name, line and "View details" (opens the details dialog). */
export function ProgrammeCard({ item, index }: ProgrammeCardProps) {
  const open = useOpenProgramme();
  return (
    <li className="pg-card" data-pg="" style={{ '--i': index } as CSSProperties}>
      <h3 className="pg-t">{item.title}</h3>
      <p className="pg-d">{item.desc}</p>
      <button
        type="button"
        className="pg-open"
        data-pg-key={item.key}
        aria-haspopup="dialog"
        aria-controls="pg-detail-dialog"
        aria-label={`${item.title}: who it is for and what is included`}
        onClick={(e) => open(item.key, e.currentTarget)}
      >
        <span className="pg-more">View details</span>
        <SlIcon name="arrow_forward" />
      </button>
    </li>
  );
}
