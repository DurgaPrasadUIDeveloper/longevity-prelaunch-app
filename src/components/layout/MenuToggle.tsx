'use client';

import { useSiteMenu } from '@/hooks/useSiteMenu';

/** The two-line menu button in the header (every width on home). */
export function MenuToggle() {
  const { expanded, toggleRef, open } = useSiteMenu();
  return (
    <button
      ref={toggleRef}
      type="button"
      className="mobile-nav-toggle"
      id="mobile-nav-toggle"
      aria-label="Open menu"
      aria-haspopup="dialog"
      aria-expanded={expanded}
      aria-controls="mobile-nav-panel"
      onClick={open}
    >
      <span className="menu-glyph" aria-hidden="true">
        <span />
        <span />
      </span>
    </button>
  );
}
