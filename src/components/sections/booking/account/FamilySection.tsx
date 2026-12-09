'use client';

import { Fragment, useState } from 'react';
import { InlineIcon } from '@/components/ui/InlineIcon';
import { useAccount } from '@/hooks/useAccount';
import { useBookingUI } from '@/hooks/useBookingUI';
import { removeFamilyMember } from '@/lib/api/account';
import { count, nameOf, pidOf, upcoming } from '@/lib/booking/account';
import { memberCard } from '@/lib/booking/cart';
import { initials, people, sexLabel } from '@/lib/booking/rules';
import { ageOn, fmtDob } from '@/lib/booking/time';
import type { Person } from '@/types/booking';

/** The people you book for: each with their upcoming bookings, links to their bookings and reports, Edit and Remove. */
export function FamilySection() {
  const { u, mine, who, setWho, goTo } = useAccount();
  const { addFamily, toast } = useBookingUI();
  const [ask, setAsk] = useState<string | null>(null);
  const mc = memberCard();
  const up = (pid: string) =>
    mine
      .filter(upcoming)
      .reduce(
        (k, b) => k + b.items.filter((it) => it.type !== 'card' && pidOf(it, u) === pid).length,
        0,
      );
  const meta = (p: Person) =>
    [
      p.sex ? sexLabel(p.sex) : p.me ? 'Add your gender' : 'Add their gender',
      p.dob
        ? `${ageOn(p.dob)} years · born ${fmtDob(p.dob)}`
        : p.me
          ? 'Add your date of birth'
          : '',
      !p.me && p.mobile ? `Signs in with +91 ${p.mobile}` : '',
      p.guardian ? 'Guardian: ' + p.guardian : '',
      mc && (mc.holders || []).includes(p.id) ? mc.name + ' member' : '',
    ]
      .filter(Boolean)
      .flatMap((t) => t.split(' · '));
  const remove = async (p: Person) => {
    await removeFamilyMember(p.id);
    setAsk(null);
    if (who === p.id) setWho('all');
    toast(`${p.name} removed from your family.`, true);
  };

  return (
    <>
      <div className="fms">
        {people().map((p) => {
          const nm = nameOf(p.id, u.name);
          const n = up(p.id);
          const M = meta(p);
          return (
            <article className="fm" key={p.id}>
              <div className="fm-h">
                <span className="pf-av">{initials(nm)}</span>
                <div>
                  <b>
                    {p.me ? `${nm} ` : nm}
                    {p.me && <span className="mute">(you)</span>}
                  </b>
                  <small>
                    {M.map((t, i) => (
                      <Fragment key={i}>
                        {i > 0 && ' '}
                        <span className="pf-f">{`${t}${i < M.length - 1 ? ' ·' : ''}`}</span>
                      </Fragment>
                    ))}
                  </small>
                </div>
              </div>
              <p className="fm-n">
                {n ? count(n, 'upcoming booking', 'upcoming bookings') : 'Nothing upcoming'}
              </p>
              <div className="acts">
                <button
                  type="button"
                  className="lk"
                  data-see={`${p.id}|bookings`}
                  onClick={() => {
                    setWho(p.id);
                    goTo('bookings');
                  }}
                >
                  Bookings
                </button>
                <button
                  type="button"
                  className="lk"
                  data-see={`${p.id}|reports`}
                  onClick={() => {
                    setWho(p.id);
                    goTo('reports');
                  }}
                >
                  Reports
                </button>
                {p.me ? (
                  <a className="lk" href="#details">
                    Edit your details
                  </a>
                ) : (
                  <>
                    <button
                      type="button"
                      className="lk"
                      data-fedit={p.id}
                      onClick={() => addFamily({ edit: p })}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="lk"
                      data-frm={p.id}
                      onClick={() => setAsk(p.id)}
                    >
                      Remove
                    </button>
                  </>
                )}
              </div>
              {ask === p.id && (
                <div className="ask">
                  <p>
                    {n
                      ? `${nm} has ${count(n, 'upcoming booking', 'upcoming bookings')}, so they stay on your account for now. Cancel those first, or call +91 9135 353 535.`
                      : `Remove ${nm} from your family? Their past orders and reports stay on your account.`}
                  </p>
                  <div className="row-btns">
                    {n ? (
                      <button
                        type="button"
                        className="btn ghost sm"
                        data-fno=""
                        onClick={() => setAsk(null)}
                      >
                        OK
                      </button>
                    ) : (
                      <>
                        <button
                          type="button"
                          className="btn sm"
                          data-fyes={p.id}
                          onClick={() => void remove(p)}
                        >
                          Remove
                        </button>
                        <button
                          type="button"
                          className="btn ghost sm"
                          data-fno=""
                          onClick={() => setAsk(null)}
                        >
                          Keep
                        </button>
                      </>
                    )}
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
      <button type="button" className="btn ghost pf-add" id="addFam" onClick={() => addFamily({})}>
        <InlineIcon name="add" />
        Add a family member
      </button>
    </>
  );
}
