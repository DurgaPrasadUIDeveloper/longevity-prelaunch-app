'use client';

import { useEffect, useRef } from 'react';
import { SexField } from '@/components/forms/SexField';
import { TextField } from '@/components/forms/TextField';
import { InlineIcon } from '@/components/ui/InlineIcon';
import { useBookingUI, type FamilyDialogOptions } from '@/hooks/useBookingUI';
import { saveFamilyMember } from '@/lib/api/account';
import { ineligible, sexBad, sexFor } from '@/lib/booking/rules';
import { family, user } from '@/lib/booking/storage';
import { todayIso } from '@/lib/booking/time';
import { useForm } from '@/lib/forms/useForm';
import { digits, isBlank, isFutureDob, isIndianMobile, isMinor } from '@/lib/forms/validators';
import type { FamilyMember, Sex } from '@/types/booking';

interface FamilyDialogProps extends FamilyDialogOptions {
  onClose: () => void;
}

interface FamilyValues extends Record<string, string> {
  name: string;
  sex: string;
  dob: string;
  mobile: string;
  guardian: string;
}

/**
 * Add (or edit) a family member: name, gender, date of birth, an optional mobile number, and a parent or
 * guardian for under-18s. Checks the age and gender against the item it was opened from.
 */
export function FamilyDialog({ it, onSaved, edit, onClose }: FamilyDialogProps) {
  const { toast } = useBookingUI();
  const u = user.get();
  const today = todayIso();
  const nameRef = useRef<HTMLInputElement>(null);
  const form = useForm<FamilyValues>(
    {
      name: edit ? String(edit.name).replace(/"/g, '') : '',
      sex: (edit ? edit.sex : sexFor(it)) || '',
      dob: edit ? edit.dob || '' : '',
      mobile: edit ? edit.mobile || '' : '',
      guardian: String((edit ? edit.guardian : '') || u?.name || '').replace(/"/g, ''),
    },
    (v) => {
      const mob = digits(v.mobile);
      if (isBlank(v.name)) return 'Add their full name.';
      if (!v.sex) return 'Choose their gender.';
      if (!v.dob) return 'Add their date of birth.';
      if (isFutureDob(v.dob)) return 'The date of birth is in the future.';
      if (isMinor(v.dob) && isBlank(v.guardian)) return "Add the parent or guardian's name.";
      if (mob && !isIndianMobile(mob))
        return 'Check their mobile number: 10 digits, starting with 6, 7, 8 or 9.';
      if (mob && mob === u?.mobile)
        return 'That is your own number. Add theirs, or leave it empty.';
      if (mob && family.get().list.some((x) => x.mobile === mob && (!edit || x.id !== edit.id)))
        return 'Another family member has this number.';
      const sb = it ? sexBad(it, { sex: v.sex as Sex }) : '';
      if (sb) return `${sb}. Check the gender.`;
      const bad = it ? ineligible(it, { dob: v.dob }) : '';
      if (bad) return `${bad}. Choose an eligible guest.`;
      return '';
    },
  );
  const { values, set, setError } = form;
  const minor = isMinor(values.dob);

  useEffect(() => {
    const t = setTimeout(() => nameRef.current?.focus(), 30);
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    addEventListener('keydown', esc);
    return () => {
      clearTimeout(t);
      removeEventListener('keydown', esc);
    };
  }, [onClose]);

  const onDob = (dob: string) => {
    set('dob', dob);
    const bad = it && dob ? ineligible(it, { dob }) : '';
    setError(bad ? `${bad}. Choose an eligible guest.` : '');
  };
  const onSex = (sex: Sex) => {
    set('sex', sex);
    const bad = it ? sexBad(it, { sex }) : '';
    setError(bad ? `${bad}. Check the gender.` : '');
  };
  const save = async () => {
    const was = edit ? family.get().list.find((x) => x.id === edit.id) : undefined;
    let saved: FamilyMember | null = null;
    const ok = await form.submit(async (v) => {
      const p: FamilyMember = {
        ...(was || { id: 'f' + Date.now().toString(36) }),
        name: v.name.trim(),
        sex: v.sex as Sex,
        dob: v.dob,
        mobile: digits(v.mobile),
        guardian: isMinor(v.dob) ? v.guardian.trim() : '',
      };
      const res = await saveFamilyMember(p);
      if (res.ok) saved = res.data;
      return res;
    });
    if (!ok || !saved) return;
    const p: FamilyMember = saved;
    onClose();
    onSaved?.(p);
    toast(was ? `${p.name}'s details are saved.` : `${p.name} saved to your family.`, !it);
  };

  return (
    <div
      className="fam-ov"
      role="dialog"
      aria-modal="true"
      aria-labelledby="fam-h"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="fam-dlg">
        <button type="button" className="x" aria-label="Close" onClick={onClose}>
          <InlineIcon name="close" />
        </button>
        <h2 id="fam-h">{edit ? 'Edit family member' : 'Add a family member'}</h2>
        <p className="meta">
          Their gender and date of birth help us show the right Horizon and services for them.
        </p>
        <TextField
          ref={nameRef}
          id="fm-n"
          label="Full name"
          autoComplete="off"
          {...form.field('name')}
        />
        <SexField name="fm-sx" value={values.sex as Sex | ''} onChange={onSex} />
        <TextField
          id="fm-d"
          label="Date of birth"
          type="date"
          max={today}
          value={values.dob}
          onChange={(e) => onDob(e.target.value)}
        />
        <TextField
          id="fm-m"
          label={
            <>
              Their mobile number <span className="opt">optional</span>
            </>
          }
          fieldClass="fm-mob"
          prefix="+91"
          inputMode="numeric"
          maxLength={10}
          autoComplete="off"
          placeholder="10-digit mobile number"
          hint="With their own number they can sign in to see their bookings and reports here, in Mr Yoda and in My Health. Leave it empty for children; you can add it later."
          {...form.field('mobile')}
        />
        <TextField
          id="fm-g"
          fieldId="fm-gw"
          fieldHidden={!minor}
          label="Parent or guardian's name"
          hint="A parent or guardian comes with anyone under 18."
          {...form.field('guardian')}
        />
        <p className="bf-e" id="fm-e" hidden={!form.error}>
          {form.error}
        </p>
        <button type="button" className="btn" id="fm-s" onClick={save}>
          {edit ? 'Save changes' : 'Save family member'}
        </button>
      </div>
    </div>
  );
}
