import type { ApiError, ApiResult } from '@/types/api';

/**
 * The one API client. Every service file calls `apiRequest`; nothing else calls fetch for the backend.
 * Base URL: NEXT_PUBLIC_API_BASE_URL. Secrets never go here: calls that need a secret key must go
 * through a Route Handler or Server Action that adds it on the server.
 */
const DEFAULT_TIMEOUT_MS = 15_000;

export interface ApiRequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  body?: unknown;
  headers?: Record<string, string>;
  timeoutMs?: number;
  signal?: AbortSignal;
}

const fail = (error: ApiError): ApiResult<never> => ({ ok: false, error });

export async function apiRequest<T>(
  path: string,
  { method = 'GET', body, headers, timeoutMs = DEFAULT_TIMEOUT_MS, signal }: ApiRequestOptions = {},
): Promise<ApiResult<T>> {
  const base = process.env.NEXT_PUBLIC_API_BASE_URL;
  if (!base) return fail({ kind: 'config', message: 'NEXT_PUBLIC_API_BASE_URL is not set.' });

  const timeout = AbortSignal.timeout(timeoutMs);
  const combined = signal ? AbortSignal.any([signal, timeout]) : timeout;

  let response: Response;
  try {
    response = await fetch(new URL(path, base), {
      method,
      headers: {
        Accept: 'application/json',
        ...(body === undefined ? {} : { 'Content-Type': 'application/json' }),
        ...headers,
      },
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: combined,
    });
  } catch (cause) {
    const timedOut = timeout.aborted;
    return fail({
      kind: timedOut ? 'timeout' : 'network',
      message: timedOut ? `No answer within ${timeoutMs} ms.` : String(cause),
    });
  }

  if (!response.ok) {
    return fail({ kind: 'http', status: response.status, message: response.statusText });
  }
  if (response.status === 204) return { ok: true, data: undefined as T };

  try {
    return { ok: true, data: (await response.json()) as T };
  } catch {
    return fail({ kind: 'parse', message: 'The response was not valid JSON.' });
  }
}

/**
 * Placeholder result for service functions whose API does not exist yet. Every TODO service function
 * returns this until it is connected, so callers already handle the error path.
 */
export const notConnected = <T>(what: string): Promise<ApiResult<T>> =>
  Promise.resolve(fail({ kind: 'config', message: `${what} is not connected to an API yet.` }));
