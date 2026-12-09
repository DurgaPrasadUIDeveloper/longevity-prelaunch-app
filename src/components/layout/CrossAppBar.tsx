'use client';

import { useEffect, useState } from 'react';
import { InlineIcon } from '@/components/ui/InlineIcon';
import {
  XAPP_NAMES,
  captureIncoming,
  forgetBack,
  readBack,
  type BackLink,
} from '@/lib/booking/xapp';

/** "Back to Mr Yoda / My Health", shown when the guest came from one of those apps in this tab. */
export function CrossAppBar() {
  const [back, setBack] = useState<BackLink | null>(null);
  useEffect(() => {
    captureIncoming();
    // Reading sessionStorage after mount keeps the server HTML the same for every guest.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setBack(readBack());
  }, []);
  if (!back) return null;
  return (
    <div className="xback">
      <a href={back.url.replace(/"/g, '%22')}>
        <InlineIcon name="arrow_forward" />
        Back to {XAPP_NAMES[back.from]}
      </a>
      <button
        type="button"
        aria-label="Hide the back link"
        onClick={() => {
          forgetBack();
          setBack(null);
        }}
      >
        ×
      </button>
    </div>
  );
}
