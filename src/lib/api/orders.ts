/**
 * Orders: create an order from the visit, cancel, and change a time.
 *
 * PLACEHOLDERS. Until the booking system exists, orders are bookings saved in the browser
 * ('yl-bookings-v1'), exactly as on the static site.
 */
import { bookings } from '@/lib/booking/storage';
import type { ApiResult } from '@/types/api';
import type { Booking } from '@/types/booking';

/**
 * Create the order for a paid (or free) visit.
 * TODO(api): create the order on the server after the payment is confirmed. Today: the booking is saved
 * to the browser.
 */
export async function createOrder(booking: Booking): Promise<ApiResult<Booking>> {
  bookings.add(booking);
  return { ok: true, data: booking };
}

/**
 * Save a changed booking (a new time, card members added).
 * TODO(api): send the change to the server, which confirms it by message. Today: the bookings list is
 * saved to the browser as it is.
 */
export async function saveBookings(list: Booking[]): Promise<ApiResult<Booking[]>> {
  bookings.save(list);
  return { ok: true, data: list };
}

/**
 * Ask to cancel a booking (allowed up to 48 hours before).
 * TODO(api): create the cancellation request and refund on the server. Today: the booking is marked as
 * "Cancellation requested" in the browser.
 */
export async function requestCancellation(
  list: Booking[],
  ref: string,
): Promise<ApiResult<Booking>> {
  const b = list.find((x) => x.ref === ref);
  if (!b) return { ok: false, error: { kind: 'http', status: 404, message: 'Booking not found.' } };
  b.cancelReq = new Date().toISOString();
  bookings.save(list);
  return { ok: true, data: b };
}
