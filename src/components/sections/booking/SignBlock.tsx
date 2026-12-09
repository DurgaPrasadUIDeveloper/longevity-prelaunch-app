'use client';

import { useState, type ReactNode } from 'react';
import { wordmarkO } from '@/components/ui/Wordmark';
import type { User } from '@/types/booking';
import { SignIn } from './SignIn';

interface SignBlockProps {
  onDone: (u: User) => void;
  /** Heading above the step line (the account page's "Sign in."). */
  head?: ReactNode;
  /** 'sgn-co' at checkout: no mark panel. */
  cls?: string;
}

/**
 * The sign-in design shared by the account page and checkout step 1: the form with its step line
 * (01 / 02) and, on the account page, the Longevity mark on a dot-grid panel.
 */
export function SignBlock({ onDone, head, cls = '' }: SignBlockProps) {
  const [n, setN] = useState<1 | 2>(1);
  const [ok, setOk] = useState(false);
  return (
    <div className={`sgn ${cls}${n === 2 ? ' s2' : ''}${ok ? ' ok' : ''}`}>
      <section className="sgn-form">
        <div className="sgn-in">
          {head}
          <div className="sgn-step" aria-hidden="true">
            <span className="sgn-bar">
              <i></i>
            </span>
            <span className="sgn-ct">
              <b data-sgn-n="">{'0' + n}</b> / 02
            </span>
          </div>
          <div data-si="">
            <SignIn
              onDone={onDone}
              onEvent={(e) => {
                if (e.t === 'step') setN(e.n);
                if (e.t === 'ok') setOk(true);
              }}
            />
          </div>
        </div>
      </section>
      {!cls.includes('sgn-co') && (
        <aside className="sgn-art" aria-hidden="true">
          <div className="sgn-sc">
            <svg className="sgn-sv" viewBox="-290 -200 580 400">
              <path className="sc-ring" transform="translate(-586 -180) scale(.5)" d={wordmarkO} />
            </svg>
          </div>
        </aside>
      )}
    </div>
  );
}
