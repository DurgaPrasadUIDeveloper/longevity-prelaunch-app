'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { TABS, type TabId } from '@/data/booking/rules';
import { horizons } from '@/data/horizons';
import { useBookingUI } from '@/hooks/useBookingUI';
import type { HorizonId } from '@/types/content';
import { BookingTabs } from './BookingTabs';
import { ClinicalPane } from './ClinicalPane';
import { HorizonDrawer } from './HorizonDrawer';
import { HorizonPane } from './HorizonPane';
import { MembershipPane } from './MembershipPane';
import { SessionsPane } from './SessionsPane';
import { TestsPane } from './TestsPane';

const isTab = (k: string): k is TabId => TABS.some(([x]) => x === k);
const isHorizon = (k: string | null): k is HorizonId => !!k && Object.hasOwn(horizons, k);

/** Scrolls to a row (#sessions/hbot) or a group (#clinical/skin) and flashes it. */
function goto(tgt: string) {
  const b = document.querySelector<HTMLElement>(
    `[data-t="${tgt}"], [data-e="${tgt}"], [data-c="${tgt}"]`,
  );
  const el = b
    ? b.closest('.r2')
    : document.querySelector(
        `.pane:not([hidden]) .grp[data-g="${tgt}"], #p-sessions:not([hidden]) .grp[data-g="${tgt}"], #p-clinical:not([hidden]) .grp[data-g="${tgt}"]`,
      );
  if (!(el instanceof HTMLElement)) return;
  const y = el.getBoundingClientRect().top + scrollY - 140;
  scrollTo({
    top: Math.max(0, y),
    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
  });
  el.classList.remove('goto');
  void el.offsetWidth;
  el.classList.add('goto');
  b?.focus({ preventScroll: true });
}

/**
 * The booking page: five tabs (the hash is the tab, so menu links and Back work), deep links to a session
 * or treatment (#sessions/hbot, #clinical/skin-base), and ?h=men|women|children opening the Horizon drawer.
 */
export function BookingCatalogue() {
  const { setDrawerOpen } = useBookingUI();
  const [tab, setTab] = useState<TabId>('horizon');
  const [drawerFor, setDrawerFor] = useState<HorizonId | null>(null);
  // Each show() bumps seq, so the effects below run even when the tab stays the same.
  const [req, setReq] = useState({ seq: 0, scroll: false, tgt: '', focus: false });
  const first = useRef(true);

  const show = useCallback((hash: string, scroll: boolean, focus = false) => {
    const [k0, t0 = ''] = hash.split('/');
    const tgt = /^[\w-]+$/.test(t0) ? t0 : '';
    setTab(isTab(k0) ? k0 : 'horizon');
    setReq((r) => ({ seq: r.seq + 1, scroll, tgt, focus }));
  }, []);

  const pick = useCallback(
    (k: TabId, focus = false) => {
      history.replaceState(null, '', '#' + k);
      show(k, true, focus);
    },
    [show],
  );

  // The tab and its scroll position once the panes have switched.
  useLayoutEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const b = document.getElementById('t-' + tab);
    b?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    if (req.focus) b?.focus();
    if (req.scroll) {
      const tw = document.querySelector('.tabs-w');
      const y = tw ? tw.getBoundingClientRect().top + scrollY - 56 : 0;
      if (scrollY > y) scrollTo({ top: y });
    }
    if (!req.tgt) return;
    const t = setTimeout(() => goto(req.tgt), 60);
    return () => clearTimeout(t);
  }, [tab, req]);

  useEffect(() => {
    // The hash and ?h= are read after mount (the server renders the Horizon tab).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    show(location.hash.slice(1) || 'horizon', false);
    const onHash = () => show(location.hash.slice(1), true);
    addEventListener('hashchange', onHash);
    const qh = new URLSearchParams(location.search).get('h');
    if (isHorizon(qh)) {
      setDrawerFor(qh);
      setDrawerOpen(true);
    }
    return () => removeEventListener('hashchange', onHash);
  }, [show, setDrawerOpen]);

  return (
    <>
      <main data-page="booking">
        <div className="wrap top">
          <h1>Book your visit.</h1>
          <p>
            Horizon assessments, wellness sessions, treatments, membership and advanced tests. Add
            what you need to your visit and check out once.
          </p>
        </div>
        <BookingTabs tab={tab} onPick={pick} />
        <HorizonPane hidden={tab !== 'horizon'} onAllSessions={() => pick('sessions')} />
        <SessionsPane hidden={tab !== 'sessions'} />
        <ClinicalPane hidden={tab !== 'clinical'} />
        <MembershipPane hidden={tab !== 'membership'} />
        <TestsPane hidden={tab !== 'tests'} />
        <div style={{ height: 96 }}></div>
      </main>
      <HorizonDrawer start={drawerFor} />
    </>
  );
}
