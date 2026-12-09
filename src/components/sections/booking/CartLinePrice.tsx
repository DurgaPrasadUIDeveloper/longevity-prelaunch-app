import { cart } from '@/lib/booking/cart';
import { inr } from '@/lib/booking/rules';
import type { CartItem } from '@/types/booking';

interface CartLinePriceProps {
  it: CartItem;
}

/** The price of a visit line: member price with the full fee struck through, or "No charge now". */
export function CartLinePrice({ it }: CartLinePriceProps) {
  if (it.type === 'request') return <span className="meta">No charge now</span>;
  const p = cart.priceOf(it);
  return (
    <>
      {inr(p)}
      {p !== it.price && <s className="was">{inr(it.price)}</s>}
    </>
  );
}
