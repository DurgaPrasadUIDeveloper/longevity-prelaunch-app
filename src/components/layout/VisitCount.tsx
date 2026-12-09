'use client';

import { useVisitCount } from '@/hooks/useStoredHeaderState';

/** The header's "Your visit" badge: items in the visit (read after mount). */
export function VisitCount() {
  return <span className="yl-visit-n">{useVisitCount()}</span>;
}
