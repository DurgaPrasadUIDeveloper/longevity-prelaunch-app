'use client';

import { useCareChipSwap } from '@/hooks/useCareChipSwap';
import { useCareStory } from '@/hooks/useCareStory';

/** Runs the Care section's pinned story and chip photo swap. Renders nothing. */
export function CareBehaviour({ sectionId }: { sectionId: string }) {
  useCareStory(sectionId);
  useCareChipSwap(sectionId);
  return null;
}
