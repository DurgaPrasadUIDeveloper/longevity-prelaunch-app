/**
 * Inline Material Symbols the home page drew in its markup, each with its own viewBox and `fill="currentColor"`.
 * (The booking pages use InlineIcon, which draws `svg.ic` instead.)
 */
const SYMBOLS = {
  arrow: {
    viewBox: '80 -880 800 800',
    d: 'M686-450H190q-13 0-21.5-8.5T160-480q0-13 8.5-21.5T190-510h496L459-737q-9-9-9-21t9-21q9-9 21-9t21 9l278 278q5 5 7 10t2 11q0 6-2 11t-7 10L501-181q-9 9-21 9t-21-9q-9-9-9-21t9-21l227-227Z',
  },
  info: {
    viewBox: '0 -960 960 960',
    d: 'M480-280q17 0 28.5-11.5T520-320v-160q0-17-11.5-28.5T480-520q-17 0-28.5 11.5T440-480v160q0 17 11.5 28.5T480-280Zm0-320q17 0 28.5-11.5T520-640q0-17-11.5-28.5T480-680q-17 0-28.5 11.5T440-640q0 17 11.5 28.5T480-600Zm0 520q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Z',
  },
} as const;

interface SymbolIconProps {
  name: keyof typeof SYMBOLS;
}

export function SymbolIcon({ name }: SymbolIconProps) {
  const icon = SYMBOLS[name];
  return (
    <svg viewBox={icon.viewBox} aria-hidden="true">
      <path fill="currentColor" d={icon.d} />
    </svg>
  );
}
