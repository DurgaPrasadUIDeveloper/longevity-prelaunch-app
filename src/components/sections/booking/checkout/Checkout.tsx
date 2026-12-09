'use client';

import { Fragment, useEffect, useRef, useState } from 'react';
import { useBookingStore } from '@/hooks/useBookingStore';
import { signOut } from '@/lib/api/auth';
import { createOrder } from '@/lib/api/orders';
import { takePayment } from '@/lib/api/payments';
import { sendBookingConfirmation } from '@/lib/api/notifications';
import { cart } from '@/lib/booking/cart';
import {
  checkoutContext,
  commitVisit,
  doneFacts,
  doneNote,
  isTime,
  problems,
  sig,
  type StepSummaries,
} from '@/lib/booking/checkout';
import { afterDraw } from '@/lib/booking/fx';
import { inr, normFor } from '@/lib/booking/rules';
import { KEYS, readRaw, removeKey, subscribe, user, writeRaw } from '@/lib/booking/storage';
import { CardMembers } from './CardMembers';
import { CheckoutDone, type DoneState } from './CheckoutDone';
import { CheckoutEmpty } from './CheckoutEmpty';
import { CheckoutSide } from './CheckoutSide';
import { CheckoutStep } from './CheckoutStep';
import { ContactDetails } from './ContactDetails';
import { GuestAssign } from './GuestAssign';
import { HealthCheck } from './HealthCheck';
import { PaymentStep } from './PaymentStep';
import { SignBlock } from '../SignBlock';
import { VisitTimes } from './VisitTimes';

/** Step ids: 1 sign in, 2 who is coming, 3 date and time, 4 payment. */
const STEPS = ['s1', 's2', 'st', 's3'] as const;
const scrollTo = (id: string, block: ScrollLogicalPosition) =>
  afterDraw(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block }));

/**
 * Checkout: sign in, who is coming (with card members and the health check), date and time, payment.
 * Everything chosen lives on the visit's items, so a reload resumes on the same step.
 */
export function Checkout() {
  const ready = useBookingStore();
  const [step, setStep] = useState(1);
  const started = useRef(false);
  const [sums, setSums] = useState<StepSummaries>({ who: '', when: '' });
  const [err, setErr] = useState({ who: false, time: false });
  const [tick, setTick] = useState(0);
  const [done, setDone] = useState<DoneState | null>(null);
  const lastSig = useRef('');
  const inited = useRef(false);
  const redraw = () => setTick((t) => t + 1);

  const go = (n: number) => {
    setStep(n);
    if (started.current) scrollTo(STEPS[n - 1], 'start');
    started.current = true;
    writeRaw(KEYS.coStep, String(n), 'session');
  };
  const commit = () => {
    setSums(commitVisit(checkoutContext()));
    lastSig.current = sig();
  };
  const signedIn = () => {
    redraw();
    // Reload on a later step: go back there if the details are still complete.
    const was = readRaw(KEYS.coStep, 'session');
    const pr = problems(checkoutContext());
    if (was === '4' && !pr.length) {
      commit();
      go(4);
    } else if ((was === '3' || was === '4') && !pr.some((t) => !isTime(t))) {
      commit();
      go(3);
    } else go(2);
  };

  const me = ready ? user.get() : null;
  const signed = !!me?.mobile;
  // Who each item is for, before the steps below draw (the session times wait for the Horizon's guest).
  if (signed) normFor();
  useEffect(() => {
    if (!ready || !signed || inited.current || !cart.items.length) return;
    inited.current = true;
    lastSig.current = sig();
    signedIn();
  });
  // Something was added or removed: the details step is drawn again; on the payment step, back to step 2.
  const stepNow = useRef(step);
  useEffect(() => {
    stepNow.current = step;
  });
  useEffect(
    () =>
      subscribe(() => {
        if (!inited.current) return;
        const s = sig();
        if (s === lastSig.current) return;
        lastSig.current = s;
        redraw();
        if (stepNow.current === 4) go(2);
      }),
    // go and redraw only use state setters, refs and storage.
    [],
  );

  // The problem lists stay up to date while shown; once a list is empty it stays hidden.
  const pr = ready && (err.who || err.time) ? problems(checkoutContext()) : [];
  const whoErr = err.who ? pr.filter((t) => !isTime(t)) : [];
  const timeErr = err.time ? pr.filter(isTime) : [];
  if ((err.who && !whoErr.length) || (err.time && !timeErr.length))
    setErr({ who: err.who && whoErr.length > 0, time: err.time && timeErr.length > 0 });

  if (done) return <CheckoutDone {...done} />;
  if (ready && !cart.items.length) return <CheckoutEmpty />;

  const toWho = () => {
    const p = problems(checkoutContext()).filter((t) => !isTime(t));
    setErr((e) => ({ ...e, who: p.length > 0 }));
    if (p.length) return scrollTo('detErr', 'center');
    commit();
    go(3);
  };
  const toPay = () => {
    const all = problems(checkoutContext());
    if (all.some((t) => !isTime(t))) {
      go(2);
      setErr((e) => ({ ...e, who: true }));
      return scrollTo('detErr', 'center');
    }
    const p = all.filter(isTime);
    setErr((e) => ({ ...e, time: p.length > 0 }));
    if (p.length) return scrollTo('detErr2', 'center');
    commit();
    go(4);
  };
  const pay = async () => {
    if (cart.issues(true).length || problems(checkoutContext()).length) {
      if (problems(checkoutContext()).some((t) => !isTime(t))) {
        go(2);
        toWho();
      } else {
        go(3);
        toPay();
      }
      return;
    }
    const ref = 'YL-' + Math.random().toString(36).slice(2, 8).toUpperCase();
    const u = user.get();
    const total = cart.total();
    const paid = await takePayment({ ref, amount: total });
    if (!paid.ok) return;
    await createOrder({
      ref,
      mobile: u?.mobile || '',
      made: new Date().toISOString(),
      items: cart.items.map((it) => ({ ...it, paid: cart.priceOf(it) })),
      total,
    });
    await sendBookingConfirmation({ ref, mobile: u?.mobile || '', email: u?.email });
    const note = doneNote();
    const facts = doneFacts(u?.name || '');
    if (!note.free) facts.push({ term: 'Paid', text: inr(total) + ', excluding GST' });
    cart.clear();
    removeKey(KEYS.coStep, 'session');
    removeKey(KEYS.hq, 'session');
    setDone({
      ref,
      free: note.free,
      text: `We have sent your ${note.free ? 'request' : 'booking details and preparation notes'} to +91 ${u?.mobile}${u?.email ? ' and ' + u.email : ''}.${note.text}`,
      facts,
    });
    window.scrollTo(0, 0);
  };

  const name = me?.name || '';
  return (
    <main className="wrap" id="main" data-page="checkout">
      <h1 className="co-h">Checkout.</h1>
      <div className="co">
        <div>
          <CheckoutStep
            id="s1"
            n={1}
            title="Sign in"
            step={step}
            bodyId="s1bd"
            sum={
              signed && me ? (
                <>
                  {`+91 ${me.mobile} `}
                  <button
                    className="linkbtn"
                    id="out"
                    onClick={async () => {
                      await signOut();
                      removeKey(KEYS.coStep, 'session');
                      location.reload();
                    }}
                  >
                    Change
                  </button>
                </>
              ) : (
                ''
              )
            }
          >
            {ready && !signed && <SignBlock cls="sgn-co" onDone={() => undefined} />}
          </CheckoutStep>
          <CheckoutStep
            id="s2"
            n={2}
            title="Who is coming"
            step={step}
            sum={sums.who}
            onEdit={() => go(2)}
          >
            <div id="pkv"></div>
            {signed && (
              <>
                <div id="guests">
                  <ContactDetails tick={tick} />
                </div>
                <GuestAssign redraw={redraw} />
                <CardMembers me={name} redraw={redraw} />
                <HealthCheck me={name} />
              </>
            )}
            <p className="err" id="detErr" style={err.who ? { display: 'block' } : undefined}>
              {whoErr.map((t, i) => (
                <Fragment key={i}>
                  {i > 0 && <br />}
                  {t}
                </Fragment>
              ))}
            </p>
            <button className="btn" id="det" onClick={toWho}>
              Continue
            </button>
          </CheckoutStep>
          <CheckoutStep
            id="st"
            n={3}
            title="Date and time"
            step={step}
            sum={sums.when}
            onEdit={() => go(3)}
          >
            {signed && <VisitTimes me={name} />}
            <p className="err" id="detErr2" style={err.time ? { display: 'block' } : undefined}>
              {timeErr.map((t, i) => (
                <Fragment key={i}>
                  {i > 0 && <br />}
                  {t}
                </Fragment>
              ))}
            </p>
            <button className="btn" id="det2" onClick={toPay}>
              Continue
            </button>
          </CheckoutStep>
          <PaymentStep step={step} ready={ready} onPay={() => void pay()} />
        </div>
        <CheckoutSide ready={ready} />
      </div>
    </main>
  );
}
