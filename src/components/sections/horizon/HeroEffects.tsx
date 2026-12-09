'use client';

import { useHeroCopyEnd } from '@/hooks/useHeroCopyEnd';
import { useHeroOpen } from '@/hooks/useHeroOpen';

/** The hero's phone measurements (`--dd-copy-end`, `--dd-open`) on the server-rendered hero. Renders nothing. */
export function HeroEffects() {
  useHeroCopyEnd('.dd-hero');
  useHeroOpen('.yl-detail-page .dd-hero-scene');
  return null;
}
