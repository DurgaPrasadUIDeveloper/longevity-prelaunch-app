'use client';

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { ACCOUNT_NAV, SECTION_SUB, type AccountSection } from '@/data/booking/account';
import { AccountContext, type AccountApi, type OpenStep } from '@/hooks/useAccount';
import { useBookingStore } from '@/hooks/useBookingStore';
import { saveBookings } from '@/lib/api/orders';
import { signOut } from '@/lib/api/auth';
import { firstName, nextUp, reportsOf, showSection } from '@/lib/booking/account';
import { bookings, seenReports, user } from '@/lib/booking/storage';
import { inDays, longDay } from '@/lib/booking/time';
import { routes } from '@/lib/routes';
import type { Booking } from '@/types/booking';
import { SignBlock } from '../SignBlock';
import { AccountMenuSheet } from './AccountMenuSheet';
import { AccountNav } from './AccountNav';
import { AccountOverview } from './AccountOverview';
import { AccountSectionView } from './AccountSectionView';
import { JxIcon } from './JxIcon';
import { Receipt } from './Receipt';
import { ReportsBanner } from './ReportsBanner';

const subscribeHash = (fn: () => void) => {
  window.addEventListener('hashchange', fn);
  return () => window.removeEventListener('hashchange', fn);
};
const readHash = () => location.hash.slice(1);
const isSection = (h: string): h is AccountSection => ACCOUNT_NAV.some((s) => s.id === h);

/**
 * The account: sign in, then one profile area with an overview and the sections Bookings, Orders, Reports,
 * Family, Addresses and Your details. Desktop: the menu on the left; phone: the menu opens as a sheet.
 * The section is the URL hash, so Back works between sections.
 */
export function Account() {
  const ready = useBookingStore();
  const hash = useSyncExternalStore(subscribeHash, readHash, () => '');
  const cur: AccountSection = isSection(hash) ? hash : '';
  const [who, setWho] = useState('all');
  const [open, setOpen] = useState<OpenStep | null>(null);
  const [openOd, setOpenOd] = useState<string | null>(null);
  const [memOpen, setMemOpen] = useState(false);
  const [sheet, setSheet] = useState(false);
  const [rcpt, setRcpt] = useState<Booking | null>(null);
  const pend = useRef<{ open: OpenStep | null; od: string | null }>({ open: null, od: null });
  const menuBtn = useRef<HTMLButtonElement>(null);
  const u = ready ? user.get() : null;
  const signed = !!u?.mobile;

  // A new section: open what the overview asked for, close the rest, back to the top.
  useEffect(
    () =>
      subscribeHash(() => {
        setOpen(pend.current.open);
        setOpenOd(pend.current.od);
        pend.current = { open: null, od: null };
        setSheet(false);
        scrollTo(0, 0);
      }),
    [],
  );
  // Signed out: the sign-in page has its own layout.
  useEffect(() => {
    if (!ready || signed) return;
    document.body.classList.add('sgn-on');
    return () => document.body.classList.remove('sgn-on');
  }, [ready, signed]);
  const title = ACCOUNT_NAV.find((s) => s.id === cur && cur)?.title;
  useEffect(() => {
    if (signed) document.title = `${title || 'Account'} · Yoda Longevity`;
  }, [signed, title]);
  // Print the receipt once it is in the page.
  useEffect(() => {
    if (!rcpt) return;
    print();
  }, [rcpt]);
  const closeSheet = useCallback(() => {
    setSheet(false);
    menuBtn.current?.focus();
  }, []);

  if (!ready) return <main className="wrap ac" id="main" data-page="account"></main>;
  if (!u || !signed)
    return (
      <main className="wrap ac" id="main" data-page="account">
        <SignBlock
          onDone={() => undefined}
          head={
            <>
              <h1 className="ac-h">Sign in.</h1>
              <p className="ac-sub">
                See your bookings, orders, reports and family with your mobile number.
              </p>
            </>
          }
        />
      </main>
    );

  const all = bookings.all();
  const mine = all.filter((b) => b.mobile === u.mobile);
  const S = seenReports.all();
  const fresh = reportsOf(mine, u).filter((r) => r.ready && !S.includes(r.key));
  const out = async () => {
    await signOut();
    location.href = routes.account;
  };
  const api: AccountApi = {
    u,
    all,
    mine,
    who,
    setWho,
    open,
    setOpen,
    memOpen,
    setMemOpen,
    goTo: (sec, o = null, od = null) => {
      pend.current = { open: o, od };
      showSection(sec);
    },
    saveAll: () => void saveBookings(all),
    printReceipt: (b) => setRcpt({ ...b }),
  };
  const L0 = nextUp(mine);
  const fn = firstName(u.name);
  const d0 = L0.length ? L0[0].t.obj.day : '';
  const w0 = d0 ? inDays(d0) : '';
  const sub = d0
    ? w0 === 'today' || w0 === 'tomorrow'
      ? `Your next visit is ${w0}.`
      : `Your next visit is on ${longDay(d0).split(',')[0]}, ${w0}.`
    : 'Your bookings, reports and family, in one place.';
  const ni = ACCOUNT_NAV.find((s) => s.id === cur) || ACCOUNT_NAV[0];

  return (
    <AccountContext.Provider value={api}>
      <main className="wrap ac" id="main" data-page="account">
        <div className="jx">
          <header className={`jx-top${cur ? ' in' : ''}`}>
            <div className="jx-hello">
              <p className="cx-k">Account</p>
              <h1>{cur ? `${title}.` : `Welcome${fn ? ', ' + fn : ''}.`}</h1>
              <p className="jx-sub">{cur ? SECTION_SUB[cur] : sub}</p>
              <button type="button" className="jx-bar" data-out="" onClick={out}>
                Sign out
                <JxIcon name="out" />
              </button>
            </div>
            <div className="jx-ph" role="img" aria-label="The lounge at Yoda Longevity"></div>
          </header>
          <div className="jx-body">
            <aside className="jx-side">
              <AccountNav cur={cur} fresh={fresh.length > 0} onSignOut={out} />
            </aside>
            <div className={`jx-main${cur ? ' in' : ''}`}>
              <button
                ref={menuBtn}
                type="button"
                className="jx-sel"
                data-menu=""
                aria-haspopup="dialog"
                aria-expanded={sheet}
                onClick={() => setSheet(true)}
              >
                <span>
                  <JxIcon name={ni.icon} />
                  {ni.title}
                  {cur !== 'reports' && fresh.length > 0 && (
                    <span className="jx-dot" style={{ margin: 0 }} aria-label=", new report"></span>
                  )}
                </span>
                <JxIcon name="down" />
              </button>
              <ReportsBanner fresh={fresh} />
              {cur ? (
                <div className="jx-in">
                  <AccountSectionView cur={cur} openOd={openOd} setOpenOd={setOpenOd} />
                  <p className="help">
                    Questions? Call +91 9135 353 535 or write to info@yodalongevity.com.
                  </p>
                </div>
              ) : (
                <AccountOverview />
              )}
            </div>
          </div>
          <button type="button" className="jx-bar jx-bar-m" data-out="" onClick={out}>
            Sign out
            <JxIcon name="out" />
          </button>
          <AccountMenuSheet
            open={sheet}
            cur={cur}
            fresh={fresh.length > 0}
            onClose={closeSheet}
            onSignOut={out}
          />
        </div>
      </main>
      {rcpt && <Receipt b={rcpt} u={u} />}
    </AccountContext.Provider>
  );
}
