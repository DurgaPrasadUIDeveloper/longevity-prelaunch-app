/*
 * Timing of the pinned Care story (static site: care-scroll-progress.js). Scroll units are viewport heights; the
 * canvas finishes growing to full width before the second photo starts to rise.
 */
const clamp = (v: number) => Math.max(0, Math.min(1, v));

export const careTiming = { intro: 0.55, hold: 0.4, transition: 0.8, between: 0.55, tail: 0.65 };

export interface CareFrame {
  /** 0 → 1 as the canvas grows from inset card to full width. */
  expansion: number;
  /** Per panel, 0 → 1 as its photo rises into place. */
  images: number[];
  /** Per panel, the copy's opacity. */
  opacity: number[];
  /** The panel whose photo is at least half in. */
  active: number;
}

export function careFrame(position: number, count = 3): CareFrame {
  const { intro, hold, transition, between } = careTiming;
  const expansion = clamp((position + 0.5) / (intro + 0.5));
  const images = Array.from({ length: count }, (_, i) =>
    i === 0 ? 1 : clamp((position - intro - hold - (i - 1) * (transition + between)) / transition),
  );
  const opacity = images.map((p, i) => {
    const entering = i === 0 ? 1 : clamp((p - 0.4) / 0.6);
    return entering * (i < count - 1 ? 1 - clamp(images[i + 1] * 2) : 1);
  });
  const active = images.reduce((n, p, i) => (p >= 0.5 ? i : n), 0);
  return { expansion, images, opacity, active };
}

/** Scroll position (in viewport heights from the runway top) where panel `index` is fully shown. */
export function carePanelPosition(index: number): number {
  const { intro, hold, transition, between } = careTiming;
  return index === 0
    ? intro + 0.2
    : intro + hold + (index - 1) * (transition + between) + transition + 0.1;
}

/** Length of the pinned scroll, in viewport heights. */
export function careTravel(count = 3): number {
  const { intro, hold, transition, between, tail } = careTiming;
  return intro + hold + (count - 1) * transition + Math.max(0, count - 2) * between + tail;
}
