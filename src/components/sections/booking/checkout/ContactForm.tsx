'use client';

import { useState, type Ref } from 'react';
import { TextField } from '@/components/forms/TextField';
import { cart } from '@/lib/booking/cart';
import { normFor } from '@/lib/booking/rules';
import { family, user } from '@/lib/booking/storage';
import { todayIso } from '@/lib/booking/time';

interface ContactFormProps {
  nmRef: Ref<HTMLInputElement>;
  needDob: boolean;
}

/** Your name, email and (for an age-limited booking) date of birth, saved as you type. */
export function ContactForm({ nmRef, needDob }: ContactFormProps) {
  const u = user.get();
  const [nm, setNm] = useState(u?.name || '');
  const [em, setEm] = useState(u?.email || '');
  const save = (patch: { name?: string; email?: string }) =>
    user.set({ ...user.get(), mobile: user.get()?.mobile || '', ...patch });
  return (
    <div className="guest">
      <h3>Your details</h3>
      <p className="meta">For the booking confirmation and reports.</p>
      <TextField
        ref={nmRef}
        id="g-nm"
        label="Full name"
        autoComplete="name"
        value={nm}
        onChange={(e) => {
          setNm(e.target.value);
          save({ name: e.target.value.trim() });
          normFor();
          cart.save();
        }}
        onBlur={() => cart.emit()}
      />
      <TextField
        id="g-em"
        label="Email"
        type="email"
        autoComplete="email"
        value={em}
        onChange={(e) => {
          setEm(e.target.value);
          save({ email: e.target.value.trim() });
        }}
      />
      {needDob && (
        <TextField
          id="g-dob"
          label="Your date of birth"
          type="date"
          autoComplete="bday"
          max={todayIso()}
          value={family.get().dob}
          onChange={(e) => {
            family.set({ ...family.get(), dob: e.target.value });
          }}
        />
      )}
    </div>
  );
}
