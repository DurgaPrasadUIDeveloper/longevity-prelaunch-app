'use client';

import type { ReactNode } from 'react';
import { useHorizonId } from '@/hooks/useHorizonId';
import { pathwayKeys } from '@/lib/horizon';

/**
 * The Horizon pages' <body>: `.yl-detail-page` and `data-horizon-pathway` (male / female / junior), which the CSS keys
 * on. Server-rendered from the route, and updated when the pathway tabs move to another Horizon page.
 */
export function HorizonBody({ children }: { children: ReactNode }) {
  const id = useHorizonId();
  return (
    <body className="yl-detail-page" data-horizon-pathway={id ? pathwayKeys[id] : undefined}>
      {children}
    </body>
  );
}
