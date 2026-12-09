'use client';

import { useEffect, useRef } from 'react';
import type { AccountSection } from '@/data/booking/account';
import { AccountNav } from './AccountNav';

interface AccountMenuSheetProps {
  open: boolean;
  cur: AccountSection;
  fresh: boolean;
  onClose: () => void;
  onSignOut: () => void;
}

/** On phones the account menu opens as a sheet from the bottom (Escape or the backdrop close it). */
export function AccountMenuSheet({ open, cur, fresh, onClose, onSignOut }: AccountMenuSheetProps) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const sh = box.current;
    (
      sh?.querySelector<HTMLElement>('[aria-current]') || sh?.querySelector<HTMLElement>('a')
    )?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);
  return (
    <div className="jx-sh" hidden={!open} ref={box}>
      <div className="jx-bd" data-menu-x="" onClick={onClose}></div>
      <div className="jx-menu" role="dialog" aria-modal="true" aria-label="Account menu">
        <span className="jx-grab" aria-hidden="true"></span>
        <AccountNav
          cur={cur}
          fresh={fresh}
          onSignOut={onSignOut}
          onLink={(to) => to === cur && onClose()}
        />
      </div>
    </div>
  );
}
