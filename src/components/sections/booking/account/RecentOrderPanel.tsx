'use client';

import { useAccount } from '@/hooks/useAccount';
import { count, orderStatus } from '@/lib/booking/account';
import { inr } from '@/lib/booking/rules';
import { fmtDate } from '@/lib/booking/time';
import { JxIcon } from './JxIcon';

/** The most recent order on the overview, with Print receipt and View order. */
export function RecentOrderPanel() {
  const { mine, goTo, printReceipt } = useAccount();
  const ob = mine.slice().sort((x, y) => String(y.made).localeCompare(String(x.made)))[0];
  if (!ob) return null;
  const st = orderStatus(ob);
  return (
    <section className="jx-pan">
      <div className="jx-ph2">
        <h2>
          Recent order <span>{`· ${ob.ref}`}</span>
        </h2>
        <div className="jx-lks">
          <button
            type="button"
            className="jx-l"
            data-print={ob.ref}
            onClick={() => printReceipt(ob)}
          >
            Print receipt
            <JxIcon name="dl" />
          </button>
          <button
            type="button"
            className="jx-l"
            data-vod={ob.ref}
            onClick={() => goTo('orders', null, ob.ref)}
          >
            View order
            <JxIcon name="arr" />
          </button>
        </div>
      </div>
      <dl className="jx-tbl">
        <div>
          <dt>Date placed</dt>
          <dd>{fmtDate(ob.made)}</dd>
        </div>
        <div>
          <dt>Items</dt>
          <dd>{count(ob.items.length, 'item', 'items')}</dd>
        </div>
        <div>
          <dt>Status</dt>
          <dd className={st[1]}>{st[0]}</dd>
        </div>
        <div>
          <dt>Total paid</dt>
          <dd>{inr(ob.total)}</dd>
        </div>
      </dl>
    </section>
  );
}
