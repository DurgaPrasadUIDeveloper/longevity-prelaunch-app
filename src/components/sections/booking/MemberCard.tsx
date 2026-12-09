'use client';

import type { MouseEvent } from 'react';
import { Wordmark } from '@/components/ui/Wordmark';
import type { CardId } from '@/types/booking';

interface MemberCardProps {
  id: CardId;
  /** Tier name ("Individual", "Couple", "Family"). */
  name: string;
  /** Tilts towards the pointer (the booking page's tiers). */
  tilt?: boolean;
}

const canTilt = () =>
  matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches;

/** The membership card picture: wordmark, tier and "Member". */
export function MemberCard({ id, name, tilt = false }: MemberCardProps) {
  const move = (e: MouseEvent<HTMLDivElement>) => {
    if (!canTilt()) return;
    const pc = e.currentTarget;
    const r = pc.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    pc.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
    pc.style.setProperty('--sh', `${x * 120}%`);
  };
  const leave = (e: MouseEvent<HTMLDivElement>) => {
    if (!canTilt()) return;
    e.currentTarget.style.transform = '';
    e.currentTarget.style.setProperty('--sh', '-40%');
  };
  return (
    <div
      className={`pcard ${id}`}
      aria-hidden="true"
      onMouseMove={tilt ? move : undefined}
      onMouseLeave={tilt ? leave : undefined}
    >
      <span className="uv"></span>
      <Wordmark />
      <div className="t">
        <span>{name}</span>
        <span>Member</span>
      </div>
    </div>
  );
}
