import type { CSSProperties } from 'react';

interface SlIconProps {
  /** File name in /assets/icons/sl/ without ".svg". */
  name: 'arrow_forward' | 'check_circle' | 'chevron_right';
  /** Mirror horizontally (a "back" chevron). */
  flip?: boolean;
}

/** Streamline mask icon: a span painted in currentColor through the SVG as a CSS mask (streamline-icons.css). */
export function SlIcon({ name, flip = false }: SlIconProps) {
  return (
    <span
      className={flip ? 'sl sl-flip' : 'sl'}
      aria-hidden="true"
      style={{ '--sl': `url(/assets/icons/sl/${name}.svg)` } as CSSProperties}
    />
  );
}
