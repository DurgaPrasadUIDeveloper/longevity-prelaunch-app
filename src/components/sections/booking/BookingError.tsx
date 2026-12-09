'use client';

import { useEffect } from 'react';

interface BookingErrorProps {
  error: unknown;
  retry: () => void;
}

/** Shown in place of a booking or legal page that failed to render; the header and footer stay. */
export function BookingError({ error, retry }: BookingErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <main className="wrap lg" id="main" tabIndex={-1}>
      <div className="legal-intro">
        <h1>Something went wrong.</h1>
        <p className="lead">This page did not load. Please try again.</p>
      </div>
      <button type="button" className="btn" onClick={() => retry()}>
        Try again
      </button>
    </main>
  );
}
