import { Fragment } from 'react';

/** Text with "<br>" drawn as line breaks (lines saved as on the static page). */
export function Lines({ text }: { text: string }) {
  return (
    <>
      {text.split('<br>').map((l, i) => (
        <Fragment key={i}>
          {i > 0 && <br />}
          {l}
        </Fragment>
      ))}
    </>
  );
}
