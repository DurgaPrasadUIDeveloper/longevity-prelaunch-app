'use client';

import { useEffect, useRef, useState } from 'react';
import { SymbolIcon } from '@/components/ui/SymbolIcon';

interface HeroTipProps {
  label: string;
  tipId: string;
  heroId: string;
}

/**
 * The (i) button after "Results kept in My Health". A tap opens the tooltip (li.tip-open, and #top.mh-tip-open for
 * the phone copy); Escape or a tap elsewhere closes it. Hover and focus show it through CSS alone.
 */
export function HeroTip({ label, tipId, heroId }: HeroTipProps) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const li = button.current?.closest('li');
    const hero = document.getElementById(heroId);
    li?.classList.toggle('tip-open', open);
    hero?.classList.toggle('mh-tip-open', open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      if (!button.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onClick);
    };
  }, [open, heroId]);

  return (
    <button
      ref={button}
      type="button"
      className="hero-tip-btn"
      aria-label={label}
      aria-describedby={tipId}
      aria-expanded={open}
      onClick={() => setOpen((v) => !v)}
    >
      <SymbolIcon name="info" />
    </button>
  );
}
