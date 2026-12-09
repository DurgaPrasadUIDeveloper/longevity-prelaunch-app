'use client';

import { useAccount } from '@/hooks/useAccount';
import { addrs, spacedMobile } from '@/lib/booking/rules';
import { family } from '@/lib/booking/storage';
import { fmtDob } from '@/lib/booking/time';
import { JxIcon } from './JxIcon';

/** Name, email, mobile, date of birth and the home collection address, on the overview. */
export function PersonalPanel() {
  const { u } = useAccount();
  const F = family.get();
  const { list, def } = addrs();
  const ad = list.find((a) => a.id === def) || list[0];
  const dd = (v: string | undefined, none: string) =>
    v ? <dd>{v}</dd> : <dd className="mute">{none}</dd>;
  return (
    <section className="jx-pan">
      <div className="jx-ph2">
        <h2>Personal information</h2>
        <div className="jx-lks">
          <a className="jx-l" href="#details">
            Edit
            <JxIcon name="arr" />
          </a>
        </div>
      </div>
      <div className="jx-cols">
        <dl className="jx-dl">
          <dt>Name</dt>
          {dd(u.name, 'Not added')}
          <dt>Email</dt>
          {dd(u.email, 'Not added')}
          <dt>Mobile</dt>
          <dd>{`+91 ${spacedMobile(u.mobile)}`}</dd>
          <dt>Born</dt>
          {dd(F.dob ? fmtDob(F.dob) : '', 'Not added')}
        </dl>
        <div className="jx-addr">
          <p className="cx-k">Home collection address</p>
          {ad ? (
            <>
              <p>
                {`${ad.label || 'Home'}${ad.id === def ? ' (default)' : ''}`}
                <br />
                {ad.flat}
                <br />
                {`${ad.area}, Hyderabad ${ad.pin}`}
              </p>
              <a className="lk" href="#addresses">
                {list.length > 1 ? 'All addresses' : 'Manage'}
              </a>
            </>
          ) : (
            <>
              <p>None saved yet. We ask for one when you book a home sample collection.</p>
              <a className="lk" href="#addresses">
                Add an address
              </a>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
