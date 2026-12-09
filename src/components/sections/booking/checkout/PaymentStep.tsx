import { cart } from '@/lib/booking/cart';
import { inr } from '@/lib/booking/rules';
import { CheckoutStep } from './CheckoutStep';

interface PaymentStepProps {
  step: number;
  /** The visit has been read from storage. */
  ready: boolean;
  onPay: () => void;
}

const METHODS = ['UPI', 'Card', 'Net banking'] as const;

/** Step 4: anything that still stops checkout, the way to pay, and Pay (or Send request when free). */
export function PaymentStep({ step, ready, onPay }: PaymentStepProps) {
  const iss = ready ? cart.issues(true) : [];
  const free = ready && cart.total() === 0;
  return (
    <CheckoutStep id="s3" n={4} title={free ? 'Send your request' : 'Payment'} step={step}>
      <div id="iss">
        {iss.map((t, i) => (
          <p className="issue" key={i}>
            {t}
          </p>
        ))}
      </div>
      <div className="pay" hidden={free}>
        {METHODS.map((m, i) => (
          <label key={m}>
            <input type="radio" name="pm" defaultChecked={i === 0} />
            {` ${m}`}
          </label>
        ))}
      </div>
      <button className="btn" id="payBtn" disabled={iss.length > 0} onClick={onPay}>
        {!ready ? 'Pay' : free ? 'Send request' : 'Pay ' + inr(cart.total())}
      </button>
      <p className="note meta" style={{ marginTop: 14 }}>
        Prices exclude GST. GST as applicable is added at payment. Your care team confirms each
        session is suitable for you before it starts. Change a time up to 24 hours before; cancel up
        to 48 hours before for a full refund to the way you paid.
      </p>
    </CheckoutStep>
  );
}
