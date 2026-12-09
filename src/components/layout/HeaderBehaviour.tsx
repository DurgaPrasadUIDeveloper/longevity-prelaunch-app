'use client';

import { useHeaderBar } from '@/hooks/useHeaderBar';

interface HeaderBehaviourProps {
  headerId: string;
  heroId?: string;
}

/** Runs the header's scroll and intro effects on the server-rendered masthead. Renders nothing. */
export function HeaderBehaviour({ headerId, heroId }: HeaderBehaviourProps) {
  useHeaderBar(headerId, heroId);
  return null;
}
