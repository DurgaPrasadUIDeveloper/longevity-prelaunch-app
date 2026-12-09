import Link from 'next/link';
import { SlIcon } from '@/components/ui/SlIcon';
import { leaveWith } from '@/data/home';

/** "What you leave with." The report, three key numbers and a booking link. */
export function LeaveWith() {
  return (
    <section className="lv" id="leave" aria-labelledby="lv-h">
      <div className="lv-wrap">
        <header className="lv-head">
          <h2 className="lv-h" id="lv-h" tabIndex={-1}>
            {leaveWith.title}
          </h2>
          {leaveWith.body.map((p) => (
            <p key={p} className="lv-body">
              {p}
            </p>
          ))}
        </header>
        <ul className="lv-strip" aria-label={leaveWith.title.replace(/\.$/, '')}>
          {leaveWith.strip.map((item) => (
            <li key={item.text}>
              {item.text}
              {'nowrap' in item && (
                <>
                  <span className="lv-nb">{item.nowrap}</span>
                  {item.after}
                </>
              )}
            </li>
          ))}
        </ul>
        <div className="lv-foot">
          <Link className="pg-cta lv-cta" id="open-register-leave" href={leaveWith.cta.href}>
            {leaveWith.cta.label}
            <SlIcon name="arrow_forward" />
          </Link>
        </div>
      </div>
    </section>
  );
}
