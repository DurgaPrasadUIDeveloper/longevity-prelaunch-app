import { mrYodaOrders } from '@/lib/booking/account';

/** Advanced tests are Mr Yoda orders: track them in the Mr Yoda app. */
export function MrYodaLink({ bookingRef }: { bookingRef: string }) {
  return (
    <a className="lk" href={mrYodaOrders(bookingRef)} target="_blank" rel="noopener">
      Track in Mr Yoda<span className="sr">, opens the Mr Yoda app in a new tab</span>
    </a>
  );
}
