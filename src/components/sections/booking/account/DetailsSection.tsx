'use client';

import { useState } from 'react';
import { SexField } from '@/components/forms/SexField';
import { TextField } from '@/components/forms/TextField';
import { InlineIcon } from '@/components/ui/InlineIcon';
import { useAccount } from '@/hooks/useAccount';
import { saveFamily, saveProfile } from '@/lib/api/account';
import { spacedMobile } from '@/lib/booking/rules';
import { family } from '@/lib/booking/storage';
import { todayKey } from '@/lib/booking/time';
import { isEmail, isFutureDob } from '@/lib/forms/validators';
import type { Sex } from '@/types/booking';

/** Your name, email, gender and date of birth (the mobile number is how you sign in). */
export function DetailsSection() {
  const { u } = useAccount();
  const F = family.get();
  const [name, setName] = useState(u.name || '');
  const [email, setEmail] = useState(u.email || '');
  const [sx, setSx] = useState<Sex | ''>(F.meSex || '');
  const [dob, setDob] = useState(F.dob || '');
  const [err, setErr] = useState('');
  const [saved, setSaved] = useState('');
  const edit =
    <T,>(set: (v: T) => void) =>
    (v: T) => {
      set(v);
      setSaved('');
    };
  const save = async () => {
    const nm = name.trim();
    const em = email.trim();
    const e = !nm
      ? 'Add your full name.'
      : !sx
        ? 'Choose your gender.'
        : em && !isEmail(em)
          ? 'Check the email address.'
          : dob && isFutureDob(dob)
            ? 'The date of birth is in the future.'
            : '';
    setErr(e);
    if (e) return;
    await saveProfile({ name: nm, email: em });
    await saveFamily({ ...family.get(), dob, meSex: sx });
    setSaved('Your details are saved.');
  };
  return (
    <div className="dt">
      <TextField
        id="d-n"
        label="Full name"
        autoComplete="name"
        value={name}
        onChange={(e) => edit(setName)(e.target.value)}
      />
      <TextField
        id="d-em"
        label="Email"
        type="email"
        autoComplete="email"
        value={email}
        onChange={(e) => edit(setEmail)(e.target.value)}
      />
      <SexField name="d-sx" value={sx} onChange={edit(setSx)} />
      <TextField
        id="d-dob"
        label="Date of birth"
        type="date"
        autoComplete="bday"
        max={todayKey()}
        value={dob}
        onChange={(e) => edit(setDob)(e.target.value)}
      />
      <div className="fld">
        <span className="lbl">Mobile number</span>
        <p className="dt-ro">{`+91 ${spacedMobile(u.mobile)}`}</p>
        <small className="meta">
          You sign in with this number. To change it, call +91 9135 353 535.
        </small>
      </div>
      <p className="bf-e" id="d-e" hidden={!err}>
        {err}
      </p>
      {saved && (
        <p className="note-ok">
          <InlineIcon name="check" />
          <span>{saved}</span>
        </p>
      )}
      <button type="button" className="btn" id="d-s" onClick={() => void save()}>
        Save details
      </button>
    </div>
  );
}
