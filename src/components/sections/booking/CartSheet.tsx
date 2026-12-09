'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { InlineIcon } from '@/components/ui/InlineIcon';
import { useBookingStore } from '@/hooks/useBookingStore';
import { useBookingUI } from '@/hooks/useBookingUI';
import { usePanelEnter } from '@/hooks/usePanelEnter';
import { cart, cartList, memberCard } from '@/lib/booking/cart';
import { inr } from '@/lib/booking/rules';
import { bookingLink, routes } from '@/lib/routes';
import { CartList } from './CartList';

interface CartSheetProps {
  open: boolean;
}

/** "Your visit": the cart sheet, created the first time it opens (ui.js sheet / drawCart). */
export function CartSheet({ open }: CartSheetProps) {
  useBookingStore();
  const { closeCart } = useBookingUI();
  const enter = usePanelEnter(open);
  const x = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (open) x.current?.focus();
  }, [open]);

  const empty = !cart.items.length && !cartList.undo;
  const iss = cart.issues();
  const sv = cart.saved();
  const card = (cart.items.find((i) => i.type === 'card') || memberCard())?.name;
  const ok = cart.items.length > 0 && !iss.length;

  return (
    <>
      <div className="sheet-bg" data-close="" onClick={closeCart} />
      <aside
        className={`sheet${enter ? ' enter' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Your visit"
      >
        <div className="sheet-h">
          <h2 className="sheet-t">Your visit</h2>
          <button ref={x} className="x" data-close="" aria-label="Close" onClick={closeCart}>
            <InlineIcon name="close" />
          </button>
        </div>
        <div className="sheet-b">
          {empty ? (
            <div className="ci-empty">
              <p>Your visit is empty.</p>
              <p className="meta">Book a Horizon assessment or a single session to start.</p>
              <Link className="btn" href={bookingLink.horizon()}>
                Book your Horizon
              </Link>
              <Link className="btn ghost" href={bookingLink.sessions()}>
                Book a session
              </Link>
            </div>
          ) : (
            <CartList />
          )}
        </div>
        <div className="sheet-f" hidden={empty}>
          {!empty && (
            <>
              {iss.length > 0 && <p className="issue">Check the notes above to continue.</p>}
              {sv > 0 && (
                <div className="tot meta">
                  <span>{`Member price with your ${card}`}</span>
                  <span>− {inr(sv)}</span>
                </div>
              )}
              <div className="tot">
                <span>Total</span>
                <span className="price">{inr(cart.total())}</span>
              </div>
              <p className="gst">GST may apply and is added at payment.</p>
              {ok ? (
                <Link className="btn" style={{ width: '100%' }} href={routes.checkout}>
                  Check out
                </Link>
              ) : (
                <button className="btn" style={{ width: '100%' }} type="button" disabled>
                  Check out
                </button>
              )}
              <p className="note meta" style={{ margin: '12px 0 0' }}>
                You sign in with your mobile number and a one‑time code.
              </p>
            </>
          )}
        </div>
      </aside>
    </>
  );
}
