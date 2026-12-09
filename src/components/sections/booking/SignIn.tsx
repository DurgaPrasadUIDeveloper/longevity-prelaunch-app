'use client';

import { useRef, useState } from 'react';
import { TextField } from '@/components/forms/TextField';
import { InlineIcon } from '@/components/ui/InlineIcon';
import { sendOtp, verifyOtp } from '@/lib/api/auth';
import { useForm } from '@/lib/forms/useForm';
import { digits, isOtp, isSignInMobile } from '@/lib/forms/validators';
import type { User } from '@/types/booking';

export type SignInEvent = { t: 'step'; n: 1 | 2 } | { t: 'err' } | { t: 'ok' };

interface SignInProps {
  onDone: (u: User) => void;
  /** Step changes, wrong entries and success (the sign-in design shows them). */
  onEvent?: (e: SignInEvent) => void;
}

/** Sign in with a mobile number and a one-time code (any 6 digits until the OTP service is connected). */
export function SignIn({ onDone, onEvent }: SignInProps) {
  const [codeStep, setCodeStep] = useState(false);
  const [sentTo, setSentTo] = useState('');
  const mob = useRef<HTMLInputElement>(null);
  const otp = useRef<HTMLInputElement>(null);
  const form = useForm({ mobile: '', otp: '' }, (v) =>
    codeStep ? (isOtp(v.otp) ? '' : 'otp') : isSignInMobile(v.mobile) ? '' : 'mobile',
  );
  // The static site showed or hid each message with an inline display style once checked.
  const [checked, setChecked] = useState({ a: false, b: false });
  const shown = (k: 'a' | 'b', bad: boolean) =>
    checked[k] ? { display: bad ? 'block' : 'none' } : undefined;

  const send = async () => {
    setChecked((c) => ({ ...c, a: true }));
    const m = digits(form.values.mobile);
    const ok = await form.submit(() => sendOtp(m));
    if (!ok) return onEvent?.({ t: 'err' });
    setSentTo('+91 ' + m);
    setCodeStep(true);
    onEvent?.({ t: 'step', n: 2 });
    setTimeout(() => otp.current?.focus());
  };
  const verify = async () => {
    setChecked((c) => ({ ...c, b: true }));
    const got: { u?: User } = {};
    const ok = await form.submit(async (v) => {
      const res = await verifyOtp(digits(v.mobile), digits(v.otp));
      if (res.ok) got.u = res.data;
      return res;
    });
    if (!ok || !got.u) return onEvent?.({ t: 'err' });
    onEvent?.({ t: 'ok' });
    onDone(got.u);
  };

  return (
    <div className="si">
      <div data-a="" hidden={codeStep}>
        <TextField
          ref={mob}
          id="si-mob"
          label="Mobile number"
          prefix="+91"
          inputMode="numeric"
          maxLength={10}
          placeholder="10-digit mobile number"
          autoComplete="tel-national"
          onKeyDown={(e) => e.key === 'Enter' && send()}
          {...form.field('mobile')}
        />
        <p className="err" data-e1="" style={shown('a', !codeStep && form.error === 'mobile')}>
          Enter a 10-digit mobile number.
        </p>
        <p className="meta si-n">
          <InlineIcon name="info" />
          <span>
            <b>Already a Mr Yoda member?</b> Use the same mobile number for a better My Health
            experience: your tests, orders and reports stay together.
          </span>
        </p>
        <button className="btn" data-send="" onClick={send}>
          Send code
        </button>
      </div>
      <div data-b="" hidden={!codeStep}>
        <TextField
          ref={otp}
          id="si-otp"
          label={
            <>
              Code sent to <span data-show="">{sentTo}</span>
            </>
          }
          inputMode="numeric"
          maxLength={6}
          placeholder="6-digit code"
          autoComplete="one-time-code"
          onKeyDown={(e) => e.key === 'Enter' && verify()}
          {...form.field('otp')}
        />
        <p className="err" data-e2="" style={shown('b', codeStep && form.error === 'otp')}>
          Enter the 6-digit code.
        </p>
        <button className="btn" data-verify="" onClick={verify}>
          Continue
        </button>
        <button
          className="linkbtn"
          data-chg=""
          onClick={() => {
            setCodeStep(false);
            onEvent?.({ t: 'step', n: 1 });
            setTimeout(() => mob.current?.focus());
          }}
        >
          Change number
        </button>
      </div>
    </div>
  );
}
