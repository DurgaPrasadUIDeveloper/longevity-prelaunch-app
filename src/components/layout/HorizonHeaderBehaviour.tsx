'use client';

import { useHorizonHeaderBar } from '@/hooks/useHorizonHeaderBar';

interface HorizonHeaderBehaviourProps {
  headerId: string;
  /** The page hero, re-read on every update (it changes with the pathway). */
  heroSelector: string;
}

/** Runs the Horizon pages' header bar effect on the server-rendered masthead. Renders nothing. */
export function HorizonHeaderBehaviour({ headerId, heroSelector }: HorizonHeaderBehaviourProps) {
  useHorizonHeaderBar(headerId, heroSelector);
  return null;
}
