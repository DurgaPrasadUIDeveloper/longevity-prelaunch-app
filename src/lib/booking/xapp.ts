/*
 * One customer across Mr Yoda, Yoda Longevity and My Health. Links between the apps carry from=, ref= and
 * return=, never a mobile number, name or email. An incoming return= is kept for this tab only when it is
 * https on an allowed host; then a "Back to Mr Yoda / My Health" bar shows. The sign-in pass (pass=) is a
 * server job and is only stripped from the address bar here.
 */
import { KEYS, readJSON, removeKey, writeJSON } from './storage';

export const XAPP_NAMES = { mryoda: 'Mr Yoda', myhealth: 'My Health' } as const;
export type XappFrom = keyof typeof XAPP_NAMES;

const HOSTS = ['mryoda-test-details.netlify.app', 'mryoda-my-health.netlify.app', 'mryoda.com'];

export interface BackLink {
  from: XappFrom;
  url: string;
}

const isFrom = (f: string | null | undefined): f is XappFrom => !!f && f in XAPP_NAMES;

/** An https URL on an allowed host, without credentials. */
export function okReturn(url: string): boolean {
  try {
    const x = new URL(url);
    return (
      x.protocol === 'https:' &&
      !x.username &&
      !x.password &&
      (HOSTS.includes(x.hostname) || x.hostname.endsWith('.mryoda.com'))
    );
  } catch {
    return false;
  }
}

/** A link to another app that brings the guest back here. */
export function xappLink(base: string, ref?: string): string {
  const x = new URL(base);
  x.searchParams.set('from', 'longevity');
  if (ref) x.searchParams.set('ref', ref);
  x.searchParams.set('return', location.origin + location.pathname + location.hash);
  return x.href;
}

/** Keeps an incoming from= / return= for this tab and strips the cross-app parameters from the address. */
export function captureIncoming(): void {
  const q = new URLSearchParams(location.search);
  const from = q.get('from');
  const ret = q.get('return');
  if (!from && !ret && !q.has('pass')) return;
  if (isFrom(from) && ret && okReturn(ret)) writeJSON(KEYS.back, { from, url: ret }, 'session');
  ['from', 'return', 'pass', 'ref'].forEach((k) => q.delete(k));
  history.replaceState(
    history.state,
    '',
    location.pathname + (q.toString() ? '?' + q : '') + location.hash,
  );
}

/** The saved way back, if it is still valid. */
export function readBack(): BackLink | null {
  const b = readJSON<BackLink | null>(KEYS.back, null, 'session');
  return b && isFrom(b.from) && okReturn(b.url) ? b : null;
}

export const forgetBack = (): void => removeKey(KEYS.back, 'session');
