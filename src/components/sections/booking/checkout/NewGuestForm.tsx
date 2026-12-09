'use client';

import { useState, type KeyboardEvent } from 'react';
import { SexField } from '@/components/forms/SexField';
import { useBookingUI } from '@/hooks/useBookingUI';
import { saveFamilyMember } from '@/lib/api/account';
import { ineligible, sexBad, sexFor } from '@/lib/booking/rules';
import { user } from '@/lib/booking/storage';
import { todayIso } from '@/lib/booking/time';
import { digits, isFutureDob, isIndianMobile, isMinor } from '@/lib/forms/validators';
import type { CartItem, Sex } from '@/types/booking';

interface NewGuestFormProps {
  /** The item the new person is for: its age and gender rules are checked. */
  it: CartItem;
  /** The new person's id (saved to your family). */
  onAdded: (pid: string) => void;
}

/** A new person in the row: gender, name, date of birth and an optional mobile. Saved to your family. */
export function NewGuestForm({ it, onAdded }: NewGuestFormProps) {
  const { toast } = useBookingUI();
  const [sx, setSx] = useState<Sex | ''>(sexFor(it));
  const [name, setName] = useState('');
  const [dob, setDob] = useState('');
  const [mob, setMob] = useState('');
  const [err, setErr] = useState('');
  const today = todayIso();

  const add = async () => {
    const nm = name.trim();
    const m = digits(mob);
    const bad = (t: string, focus?: string) => {
      setErr(t);
      if (focus) document.getElementById(focus)?.focus();
    };
    if (!nm) return bad('Add their full name.', 'nn');
    if (!sx) return bad('Choose their gender.');
    if (sexBad(it, { sex: sx })) return bad(`${sexBad(it, { sex: sx })}. Check the gender.`);
    if (!dob) return bad('Add their date of birth.', 'nd');
    if (isFutureDob(dob)) return bad('The date of birth is in the future.');
    if (m && !isIndianMobile(m)) return bad('Check their mobile number: 10 digits.', 'nm');
    const no = ineligible(it, { dob });
    if (no) return bad(`${no}. Check the date of birth.`);
    const p = {
      id: 'f' + Date.now().toString(36),
      name: nm,
      sex: sx,
      dob,
      mobile: m,
      guardian: isMinor(dob) ? user.get()?.name || '' : '',
    };
    await saveFamilyMember(p);
    onAdded(p.id);
    toast(`${nm} saved to your family.`);
  };
  const enter = (e: KeyboardEvent) => {
    if (e.key === 'Enter') void add();
  };
  const onDob = (v: string) => {
    setDob(v);
    const no = v ? ineligible(it, { dob: v }) : '';
    setErr(no ? `${no}. Check the date of birth.` : '');
  };

  return (
    <div className="who-new">
      <SexField name="nsx" value={sx} onChange={setSx} compact />
      <input
        id="nn"
        placeholder="Full name"
        aria-label="Full name"
        autoComplete="off"
        value={name}
        onChange={(e) => setName(e.target.value)}
        onKeyDown={enter}
      />
      <input
        id="nd"
        type="date"
        max={today}
        aria-label="Date of birth"
        value={dob}
        onChange={(e) => onDob(e.target.value)}
        onKeyDown={enter}
      />
      <input
        id="nm"
        type="tel"
        inputMode="numeric"
        maxLength={10}
        placeholder="Mobile (optional)"
        aria-label="Their mobile number, optional"
        autoComplete="off"
        value={mob}
        onChange={(e) => setMob(e.target.value)}
        onKeyDown={enter}
      />
      <button type="button" className="btn sm" id="nsave" onClick={() => void add()}>
        Add
      </button>
      <p className="meta who-m">
        With their own number they can sign in later and see their reports.
      </p>
      <p className="meta who-g" id="ng" hidden={!isMinor(dob)}>
        Under 18: you are their guardian for this visit.
      </p>
      <p className="bf-e" id="ne" hidden={!err}>
        {err}
      </p>
    </div>
  );
}
