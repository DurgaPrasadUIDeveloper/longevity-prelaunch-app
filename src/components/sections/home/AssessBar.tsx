'use client';

import Link from 'next/link';
import { SymbolIcon } from '@/components/ui/SymbolIcon';
import { hero } from '@/data/home';
import { useAssessBar } from '@/hooks/useAssessBar';

/** Phones: "View the Horizon Assessment" fixed to the foot of the screen once the hero has scrolled away. */
export function AssessBar({ heroId }: { heroId: string }) {
  const on = useAssessBar(heroId);
  return (
    <Link
      className={on ? 'hero-assess home-assess-bar is-on' : 'hero-assess home-assess-bar'}
      href={hero.assess.href}
      aria-hidden={!on}
      tabIndex={on ? 0 : -1}
    >
      {hero.assess.label}
      <SymbolIcon name="arrow" />
    </Link>
  );
}
