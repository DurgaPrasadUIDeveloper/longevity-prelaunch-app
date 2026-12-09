/**
 * Notifications: booking confirmations and changes by SMS, email or WhatsApp. Sending must happen on
 * the server.
 *
 * PLACEHOLDER. Nothing is sent yet; the confirmation page still says the details were sent, as on the
 * static site.
 */
import type { ApiResult } from '@/types/api';

export interface ConfirmationRequest {
  ref: string;
  mobile: string;
  email?: string;
}

/**
 * Send the booking confirmation and preparation notes.
 * TODO(api): send by SMS / email / WhatsApp from the server. Today: nothing is sent.
 */
export async function sendBookingConfirmation(
  req: ConfirmationRequest,
): Promise<ApiResult<ConfirmationRequest>> {
  return { ok: true, data: req };
}
