import { MY_STEPS } from '@/lib/booking/account';

/** The Mr Yoda order status as four steps. */
export function MyOrderSteps({ step }: { step: number }) {
  return (
    <ol className="mys" aria-label="Mr Yoda order status">
      {MY_STEPS.map((l, j) => (
        <li
          key={l}
          className={j < step ? 'done' : j === step ? 'now' : ''}
          aria-current={j === step ? 'step' : undefined}
        >
          {l}
        </li>
      ))}
    </ol>
  );
}
