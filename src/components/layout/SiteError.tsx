'use client';

import { useEffect } from 'react';

interface SiteErrorProps {
  error: unknown;
  retry: () => void;
}

/** Shown in place of the home or a Horizon page if it fails while rendering; the layout (fonts, styles) stays. */
export function SiteError({ error, retry }: SiteErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <main id="main" style={{ padding: '120px 24px', textAlign: 'center' }}>
      <h1>Something went wrong.</h1>
      <p>Please try again.</p>
      <button type="button" onClick={() => retry()}>
        Try again
      </button>
    </main>
  );
}
