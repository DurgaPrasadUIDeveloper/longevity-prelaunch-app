'use client';

/** Last-resort error page, used only if a root layout itself fails. */
export default function GlobalError({
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <html lang="en-IN">
      <body
        style={{ fontFamily: 'system-ui, sans-serif', padding: '48px 24px', textAlign: 'center' }}
      >
        <h1>Something went wrong.</h1>
        <button type="button" onClick={() => retry()}>
          Try again
        </button>
      </body>
    </html>
  );
}
