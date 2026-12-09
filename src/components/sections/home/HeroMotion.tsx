'use client';

import { useHeroParallax } from '@/hooks/useHeroParallax';
import { useHeroSlides } from '@/hooks/useHeroSlides';

/** Runs the hero's photo crossfade and scroll zoom on the server-rendered hero. Renders nothing. */
export function HeroMotion({ heroId }: { heroId: string }) {
  useHeroSlides(heroId);
  useHeroParallax(heroId);
  return null;
}
