'use client';

import { useRef, useState } from 'react';
import { cart } from '@/lib/booking/cart';
import { rule } from '@/lib/booking/rules';
import { family, user } from '@/lib/booking/storage';
import { fmtDob } from '@/lib/booking/time';
import { afterDraw } from '@/lib/booking/fx';
import { ContactForm } from './ContactForm';

interface ContactDetailsProps {
  /** Bumped wherever the static page redrew the details step (the form folds only then). */
  tick: number;
}

const needsDob = (): boolean => cart.items.some((it) => it.pid === 'me' && !!rule(it));
const isComplete = (): boolean => {
  const u = user.get();
  return !!u?.name && /\S+@\S+\.\S+/.test(u.email || '') && (!needsDob() || !!family.get().dob);
};

/** Your details, filled in from sign-in: one line with Edit once complete. */
export function ContactDetails({ tick }: ContactDetailsProps) {
  const [edit, setEdit] = useState(false);
  const [snap, setSnap] = useState({ tick: -1, complete: false, needDob: false });
  if (snap.tick !== tick) setSnap({ tick, complete: isComplete(), needDob: needsDob() });
  const complete = snap.complete && !edit;
  const u = user.get();
  const nm = useRef<HTMLInputElement>(null);

  if (complete && u) {
    return (
      <div className="me-sum">
        <div>
          <b>{u.name}</b>
          <small>{`${u.email}${snap.needDob ? ' · born ' + fmtDob(family.get().dob) : ''} · +91 ${u.mobile}`}</small>
        </div>
        <button
          type="button"
          className="linkbtn"
          id="g-edit"
          onClick={() => {
            setEdit(true);
            afterDraw(() => nm.current?.focus());
          }}
        >
          Edit
        </button>
      </div>
    );
  }
  return <ContactForm key={tick} nmRef={nm} needDob={snap.needDob} />;
}
