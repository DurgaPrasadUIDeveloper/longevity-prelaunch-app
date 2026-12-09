'use client';

import { useEffect, useState } from 'react';

const MIN_MS = 700; // shown for at least this long after the page started loading
const MAX_MS = 3600; // and never longer (the CSS also fades it at 4 s without JS)
const FADE_MS = 520;

const MARK =
  'M540.24 725.74Q625.84 725.74 697.78 698.74Q769.73 671.74 822.81 622.24Q875.89 572.74 905.04 506.38Q919.53 473.4 926.81 437.62H926.86Q1009.2 368.85 1079.34 362.87Q1009.26 356.89 927 288.12H926.95Q919.66 252.2 905.04 219.07Q875.89 153 822.81 103.5Q769.73 54 697.78 27Q625.84 0 539.67 0Q453.08 0 381.34 27Q309.61 54 256.03 103.29Q202.44 152.57 173.8 218.65Q159.4 251.86 152.24 288.12H152.19Q70.01 356.89 0 362.87Q70.01 368.85 152.19 437.62H152.24Q159.4 473.88 173.8 507.09Q202.44 573.17 256.03 622.45Q309.61 671.74 381.34 698.74Q453.08 725.74 540.24 725.74ZM539.67 566.2Q491.43 566.2 450.97 551.22Q410.51 536.23 380.25 508.34Q349.99 480.44 334.15 443.7Q327.77 428.92 323.96 412.95H324.02Q361.3 366.88 393.06 362.87Q361.34 358.86 324.12 312.79H324.06Q327.85 297.05 334.15 282.33Q349.99 245.3 380.25 217.4Q410.51 189.51 450.97 174.53Q491.43 159.54 539.67 159.54Q587.91 159.54 628.37 174.53Q668.83 189.51 698.88 217.12Q728.92 244.73 744.98 281.75Q751.46 296.7 755.32 312.79H755.26Q718.01 358.86 686.28 362.87Q718.01 366.88 755.26 412.95H755.32Q751.46 429.04 744.98 443.99Q728.92 481.01 698.88 508.62Q668.83 536.23 628.37 551.22Q587.91 566.2 539.67 566.2Z';

/**
 * The opening loader: a white screen with the YODA black-hole mark and two orbiting arcs. html.yl-loading holds the
 * page still while it shows; it clears once the page has loaded (no sooner than 0.7 s, no later than 3.6 s).
 */
export function PageLoader() {
  const [phase, setPhase] = useState<'on' | 'done' | 'gone'>('on');

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('yl-loading');
    let gone = false;
    const timers: number[] = [];
    const done = () => {
      if (gone) return;
      gone = true;
      timers.push(
        window.setTimeout(
          () => {
            setPhase('done');
            root.classList.remove('yl-loading');
            timers.push(window.setTimeout(() => setPhase('gone'), FADE_MS));
          },
          Math.max(0, MIN_MS - performance.now()),
        ),
      );
    };
    if (document.readyState === 'complete') done();
    else addEventListener('load', done, { once: true });
    timers.push(window.setTimeout(done, Math.max(0, MAX_MS - performance.now())));
    return () => {
      removeEventListener('load', done);
      timers.forEach(clearTimeout);
      root.classList.remove('yl-loading');
    };
  }, []);

  if (phase === 'gone') return null;
  return (
    <div id="yl-loader" className={phase === 'done' ? 'is-done' : undefined} aria-hidden="true">
      <div className="yl-l-stage">
        <span className="yl-l-axis" />
        <svg className="yl-l-orbit" viewBox="0 0 120 120">
          <circle className="a" cx="60" cy="60" r="56" pathLength="400" />
          <circle
            className="b"
            cx="60"
            cy="60"
            r="56"
            pathLength="400"
            transform="rotate(180 60 60)"
          />
        </svg>
        <svg className="yl-l-mark" viewBox="0 0 1079.34 725.74">
          <path d={MARK} />
        </svg>
      </div>
    </div>
  );
}
