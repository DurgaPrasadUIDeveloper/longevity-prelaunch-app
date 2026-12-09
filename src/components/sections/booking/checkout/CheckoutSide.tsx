'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { InlineIcon } from '@/components/ui/InlineIcon';
import { cart, memberCard } from '@/lib/booking/cart';
import { fx } from '@/lib/booking/fx';
import { inr } from '@/lib/booking/rules';
import { bookingLink } from '@/lib/routes';
import { CartList } from '../CartList';

interface CheckoutSideProps {
  /** The visit has been read from storage. */
  ready: boolean;
}

/** The visit beside the steps (a fold-out bar on phones): lines with who each is for, and the total. */
export function CheckoutSide({ ready }: CheckoutSideProps) {
  const [on, setOn] = useState(false);
  const tot = useRef<HTMLSpanElement>(null);
  const tot2 = useRef<HTMLSpanElement>(null);
  const total = ready ? inr(cart.total()) : '';
  const was = useRef('');
  // The total pops when it changes (not on the first draw).
  useEffect(() => {
    if (was.current && was.current !== total) {
      fx(tot.current, 'yl-pop');
      fx(tot2.current, 'yl-pop');
    }
    was.current = total;
  }, [total]);
  const n = cart.items.length;
  const sv = ready ? cart.saved() : 0;
  const card = cart.items.find((i) => i.type === 'card') || memberCard();

  return (
    <aside className={`side${on ? ' on' : ''}`} id="side">
      <button
        className="side-tog"
        type="button"
        aria-expanded={on}
        aria-controls="sideB"
        onClick={() => setOn(!on)}
      >
        <span>
          {'Your visit · '}
          <span id="cnt">{ready ? `${n}${n === 1 ? ' item' : ' items'}` : ''}</span>
        </span>
        <span className="tg">
          <span className="price" id="tot2" ref={tot2}>
            {total}
          </span>
          <InlineIcon name="arrow_forward" />
        </span>
      </button>
      <h3>Your visit</h3>
      <div className="side-b" id="sideB">
        <div id="items">{ready && <CartList withFor />}</div>
        <div id="sv">
          {sv > 0 && (
            <div className="tot meta" style={{ margin: '14px 0 0' }}>
              <span>{`Member price with your ${card?.name}`}</span>
              <span>{`− ${inr(sv)}`}</span>
            </div>
          )}
        </div>
        <div className="tot side-tot">
          <span>Total</span>
          <span className="price" id="tot" ref={tot}>
            {total}
          </span>
        </div>
        <p className="gst side-gst">GST may apply and is added at payment.</p>
        <Link className="side-more" href={bookingLink.sessions()}>
          <InlineIcon name="add" />
          Add more to your visit
        </Link>
      </div>
    </aside>
  );
}
