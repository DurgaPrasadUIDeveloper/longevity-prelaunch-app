/**
 * Sign-in: send and verify the one-time code for a mobile number.
 *
 * PLACEHOLDERS. Until the OTP service exists, these keep the static site's behaviour: no SMS is sent and
 * any 6-digit code passes. The signed-in guest is kept in the browser ('yl-user-v1').
 */
import { user } from '@/lib/booking/storage';
import type { ApiResult } from '@/types/api';
import type { User } from '@/types/booking';

/**
 * Send a one-time code to +91 `mobile`.
 * TODO(api): call the OTP service through a Route Handler or Server Action (the SMS key stays on the
 * server). Today: nothing is sent; the form moves to the code step.
 */
export async function sendOtp(mobile: string): Promise<ApiResult<{ mobile: string }>> {
  return { ok: true, data: { mobile } };
}

/**
 * Check the code and sign the guest in.
 * TODO(api): verify `code` on the server and return a session. Today: any 6 digits pass, and the mobile
 * number is saved to the browser as the signed-in guest (keeping their name, email and addresses).
 */
export async function verifyOtp(mobile: string, code: string): Promise<ApiResult<User>> {
  void code;
  const u: User = { ...user.get(), mobile };
  user.set(u);
  return { ok: true, data: u };
}

/**
 * Sign out.
 * TODO(api): end the server session. Today: the signed-in guest is removed from the browser.
 */
export async function signOut(): Promise<ApiResult<null>> {
  user.clear();
  return { ok: true, data: null };
}
