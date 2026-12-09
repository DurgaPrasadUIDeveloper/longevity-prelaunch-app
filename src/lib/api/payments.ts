/**
 * Payments: start a payment (UPI, card, net banking) and confirm it. The gateway's secret key must stay
 * on the server (Route Handler or Server Action).
 *
 * PLACEHOLDER. Until a gateway is connected, payment is simulated and always succeeds, as on the static
 * site (the method choice is not read).
 */
import type { ApiResult } from '@/types/api';

export interface PaymentRequest {
  ref: string;
  /** Rupees, excluding GST. */
  amount: number;
}

/**
 * Take the payment for a visit.
 * TODO(api): create a gateway order on the server, open the gateway's checkout, and confirm the payment
 * by its webhook. Today: succeeds at once without charging anything.
 */
export async function takePayment(
  req: PaymentRequest,
): Promise<ApiResult<{ ref: string; paid: number }>> {
  return { ok: true, data: { ref: req.ref, paid: req.amount } };
}
