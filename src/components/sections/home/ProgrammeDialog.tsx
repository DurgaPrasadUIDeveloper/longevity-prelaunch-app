'use client';

import Link from 'next/link';
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { programmes, type Programme } from '@/data/home';
import { useScrollLock } from '@/hooks/useScrollLock';

type OpenProgramme = (key: string, opener: HTMLElement) => void;

const ProgrammeDialogContext = createContext<OpenProgramme | null>(null);

export function useOpenProgramme(): OpenProgramme {
  const open = useContext(ProgrammeDialogContext);
  if (!open) throw new Error('useOpenProgramme must be used inside <ProgrammeDialogProvider>.');
  return open;
}

/**
 * Provides "View details" for the programme cards and renders the details dialog after `children` (the static site
 * placed it after the footer). The page scroll locks while it is open; closing returns focus to the card.
 */
export function ProgrammeDialogProvider({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const handoff = useRef(false);
  const [item, setItem] = useState<Programme | null>(null);
  const scrollLock = useScrollLock();

  const open = useCallback<OpenProgramme>(
    (key, from) => {
      const next = programmes.items.find((p) => p.key === key);
      const dlg = dialog.current;
      if (!next || !dlg) return;
      opener.current = from;
      setItem(next);
      scrollLock.lock();
      if (!dlg.open) dlg.showModal();
      dlg.scrollTop = 0;
      title.current?.focus({ preventScroll: true });
    },
    [scrollLock],
  );

  const close = () => {
    if (dialog.current?.open) dialog.current.close();
  };
  const onClose = () => {
    scrollLock.unlock();
    if (opener.current?.isConnected && !handoff.current)
      opener.current.focus({ preventScroll: true });
    handoff.current = false;
  };

  const value = useMemo(() => open, [open]);
  return (
    <ProgrammeDialogContext.Provider value={value}>
      {children}
      <dialog
        ref={dialog}
        className="care-detail pg-detail"
        id="pg-detail-dialog"
        aria-labelledby="pg-detail-title"
        onClose={onClose}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        <div className="care-detail-inner">
          <header className="care-detail-head">
            <p />
            <button
              className="care-detail-close"
              data-pg-close=""
              type="button"
              aria-label={programmes.dialog.close}
              onClick={close}
            >
              <span aria-hidden="true">×</span>
            </button>
          </header>
          <h2 id="pg-detail-title" tabIndex={-1} ref={title}>
            {item?.title}
          </h2>
          <h3>{programmes.dialog.who}</h3>
          <p className="care-detail-description" data-pg-who="">
            {item?.who}
          </p>
          <h3>{programmes.dialog.what}</h3>
          <p className="care-detail-description" data-pg-what="">
            {item?.what}
          </p>
          <Link
            className="care-card-register"
            id="pg-detail-register"
            href={programmes.cta.href}
            onClick={() => {
              handoff.current = true;
              close();
            }}
          >
            {programmes.cta.label}
          </Link>
        </div>
      </dialog>
    </ProgrammeDialogContext.Provider>
  );
}
