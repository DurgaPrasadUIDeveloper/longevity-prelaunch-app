import { InlineIcon } from '@/components/ui/InlineIcon';
import { mh, type ReportRow } from '@/lib/booking/account';
import { person } from '@/lib/booking/rules';
import { seenReports } from '@/lib/booking/storage';
import { ExtLink } from './ExtLink';

/** "Your Horizon for Men report is ready." until it is opened or dismissed. */
export function ReportsBanner({ fresh }: { fresh: ReportRow[] }) {
  if (!fresh.length) return null;
  const keys = fresh.map((r) => r.key).join(' ');
  const whose = (r: ReportRow) => {
    const p = person(r.pid);
    return p && !p.me ? p.name + "'s" : 'Your';
  };
  const short = (r: ReportRow) => `${whose(r)} ${r.name.replace(/ report$/, '')}`;
  return (
    <div className="cx-bn">
      <div className="mh-ready" role="status">
        <span className="mh-dot" aria-hidden="true"></span>
        <div>
          <b>
            {fresh.length === 1
              ? `${short(fresh[0])} report is ready.`
              : `${fresh.length} reports are ready.`}
          </b>
          <small>
            {`${fresh.length > 1 ? fresh.map(short).join(' · ') + '. ' : ''}See your results, what they mean and your plan in My Health.`}
          </small>
        </div>
        <ExtLink href={mh('reports', fresh[0].ref)} cls="btn sm" seen={keys}>
          View in My Health
        </ExtLink>
        <button
          type="button"
          className="mh-x"
          aria-label="Dismiss"
          data-seen={keys}
          onClick={() => seenReports.add(keys.split(' '))}
        >
          <InlineIcon name="close" />
        </button>
      </div>
    </div>
  );
}
