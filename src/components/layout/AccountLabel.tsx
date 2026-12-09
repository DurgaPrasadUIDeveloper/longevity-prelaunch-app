'use client';

import { useSignedIn } from '@/hooks/useStoredHeaderState';

interface AccountLabelProps {
  /** Label while signed out ("Sign in"). */
  label: string;
  /** The header's nav-t span (with data-t for the hover roll) or the menu's plain text. */
  asNavText?: boolean;
}

const SIGNED_IN = 'Account';

/** "Sign in", or "Account" once a guest has signed in on this device (read after mount). */
export function AccountLabel({ label, asNavText = false }: AccountLabelProps) {
  const text = useSignedIn() ? SIGNED_IN : label;
  if (!asNavText) return text;
  return (
    <span className="nav-t" data-t={text}>
      {text}
    </span>
  );
}
