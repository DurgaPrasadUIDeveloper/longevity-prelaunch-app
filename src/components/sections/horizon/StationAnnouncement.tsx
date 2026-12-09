/** The polite live region beside each rail (kept empty, as on the static site). */
export function StationAnnouncement() {
  return (
    <p aria-atomic="true" aria-live="polite" className="sr-only" data-station-announcement="" />
  );
}
