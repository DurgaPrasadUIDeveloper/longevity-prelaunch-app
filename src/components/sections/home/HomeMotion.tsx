'use client';

import { useEditorialMotion } from '@/hooks/useEditorialMotion';
import { useFaqMotion } from '@/hooks/useFaqMotion';
import { useHorizonCardShift } from '@/hooks/useHorizonCardShift';
import { useQuietReveal } from '@/hooks/useQuietReveal';
import { useRiseIn } from '@/hooks/useRiseIn';

/** Page-wide motion on the server-rendered home sections (reveals, parallax, card hover, FAQ). Renders nothing. */
export function HomeMotion() {
  useRiseIn('#care [data-cf], #beyond [data-bh], #programs [data-pg]');
  useEditorialMotion();
  useQuietReveal();
  useHorizonCardShift('#quiet-story .qx-path');
  useFaqMotion('#faq .faq-item');
  return null;
}
