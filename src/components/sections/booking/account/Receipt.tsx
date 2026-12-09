import { createPortal } from 'react-dom';
import { plain } from '@/lib/booking/account';
import { inr } from '@/lib/booking/rules';
import { fmtDate } from '@/lib/booking/time';
import type { Booking, User } from '@/types/booking';

interface ReceiptProps {
  b: Booking;
  u: User;
}

/** The printable receipt (shown only when printing), at the end of the body. */
export function Receipt({ b, u }: ReceiptProps) {
  return createPortal(
    <div id="rcpt">
      <p className="rc-b">Yoda Longevity</p>
      <h1>Receipt</h1>
      <p>
        {`Order ${b.ref} · placed ${fmtDate(b.made)}`}
        <br />
        {`${u.name || ''} · +91 ${u.mobile}`}
      </p>
      <table>
        <tbody>
          {b.items.map((it, i) => (
            <tr key={i}>
              <td>
                {it.name}
                <small>
                  {[it.guest && it.type !== 'card' ? 'For ' + it.guest : '', plain(it.when)]
                    .filter(Boolean)
                    .join(' · ')}
                </small>
              </td>
              <td>{it.type === 'request' ? 'No charge' : inr(it.paid)}</td>
            </tr>
          ))}
          <tr className="rc-t">
            <td>Paid, excluding GST</td>
            <td>{inr(b.total)}</td>
          </tr>
        </tbody>
      </table>
      <p className="rc-f">
        Yoda Longevity, Inorbit Mall Road, Madhapur, Hyderabad 500081 · +91 9135 353 535 ·
        info@yodalongevity.com
      </p>
    </div>,
    document.body,
  );
}
