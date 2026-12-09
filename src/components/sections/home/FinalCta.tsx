import Link from 'next/link';
import { SplitHeading } from '@/components/ui/SplitHeading';
import { finalCta } from '@/data/home';
import { rv } from './motionAttrs';

/** "Start with your Horizon." The closing booking link. */
export function FinalCta() {
  return (
    <section className="fc" id="final-cta" aria-labelledby="fc-h">
      <div className="fc-copy">
        <SplitHeading className="fc-h" id="fc-h" tabIndex={-1} text={finalCta.title} {...rv(0)} />
        <p className="fc-lead" {...rv(1)}>
          {finalCta.lead}
        </p>
        <Link
          className="btn btn-light fc-cta"
          id="open-register-final"
          href={finalCta.cta.href}
          {...rv(2)}
        >
          {finalCta.cta.label}
        </Link>
      </div>
    </section>
  );
}
