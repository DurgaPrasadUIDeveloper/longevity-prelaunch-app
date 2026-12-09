'use client';

import { useState } from 'react';
import { ACCOUNT_NAV, HELP, type AccountSection } from '@/data/booking/account';
import { JxIcon } from './JxIcon';

interface AccountNavProps {
  cur: AccountSection;
  /** New reports: a dot on Reports. */
  fresh: boolean;
  onSignOut: () => void;
  /** A link in the phone menu was tapped. */
  onLink?: (to: AccountSection) => void;
}

/** The account menu: sections, Need help? (phone and email in place) and Sign out. */
export function AccountNav({ cur, fresh, onSignOut, onLink }: AccountNavProps) {
  const [help, setHelp] = useState(false);
  return (
    <nav className="jx-nav" aria-label="Account">
      {ACCOUNT_NAV.map((s) => (
        <a
          key={s.id}
          href={`#${s.id}`}
          aria-current={s.id === cur ? 'page' : undefined}
          onClick={onLink ? () => onLink(s.id) : undefined}
        >
          <JxIcon name="arr" cls="ar" />
          <JxIcon name={s.icon} />
          <span>{s.title}</span>
          {s.id === 'reports' && fresh && <span className="jx-dot" aria-label=", new"></span>}
        </a>
      ))}
      <hr />
      <button type="button" data-help="" aria-expanded={help} onClick={() => setHelp(!help)}>
        <JxIcon name="arr" cls="ar" />
        <JxIcon name="help" />
        <span>Need help?</span>
      </button>
      <p className="jx-hp" hidden={!help}>
        <a href={`tel:${HELP.tel}`}>{HELP.phone}</a>
        <br />
        <a href={`mailto:${HELP.email}`}>{HELP.email}</a>
      </p>
      <button type="button" data-out="" onClick={onSignOut}>
        <JxIcon name="arr" cls="ar" />
        <JxIcon name="out" />
        <span>Sign out</span>
      </button>
    </nav>
  );
}
