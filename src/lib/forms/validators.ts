/*
 * The validation rules of the booking forms, written once. Each returns true when the value passes.
 * Messages stay with the forms, because each form words its errors slightly differently (as today).
 */
import { ageOn, todayIso } from '@/lib/booking/time';

/** Digits only, e.g. "98765 43210" → "9876543210". */
export const digits = (v: string): string => v.replace(/\D/g, '');

/** Sign-in mobile number: any 10 digits (as lenient as the static site; no 6–9 check here). */
export const isSignInMobile = (v: string): boolean => digits(v).length === 10;
/** Indian mobile number: 10 digits starting with 6, 7, 8 or 9 (family members, guests). */
export const isIndianMobile = (v: string): boolean => /^[6-9]\d{9}$/.test(v);
/** One-time code: 6 digits. */
export const isOtp = (v: string): boolean => digits(v).length === 6;
export const isEmail = (v: string): boolean => /\S+@\S+\.\S+/.test(v);
export const isPin = (v: string): boolean => /^\d{6}$/.test(v);
/** A date of birth (YYYY-MM-DD) that is not in the future. */
export const isFutureDob = (dob: string): boolean => dob > todayIso();
/** Under 18 today: a parent or guardian is needed. */
export const isMinor = (dob: string): boolean => !!dob && ageOn(dob) < 18;
export const isBlank = (v: string | undefined): boolean => !(v || '').trim();
