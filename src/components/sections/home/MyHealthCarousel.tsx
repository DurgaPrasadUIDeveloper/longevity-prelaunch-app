'use client';

import { useMyHealthCarousel } from '@/hooks/useMyHealthCarousel';

/** Runs the My Health row's arrows, keys, drag and counter. Renders nothing. */
export function MyHealthCarousel({ sectionId }: { sectionId: string }) {
  useMyHealthCarousel(sectionId);
  return null;
}
