'use client';

import { useCardTilt } from '@/hooks/useCardTilt';

/** Runs the membership card tilt. Renders nothing. */
export function CardTilt({ selector }: { selector: string }) {
  useCardTilt(selector);
  return null;
}
