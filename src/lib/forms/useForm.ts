'use client';

import { useCallback, useState } from 'react';
import type { ApiResult } from '@/types/api';

export type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

/** Returns the first problem with the values, or '' when they are fine. */
export type Validate<V> = (values: V) => string;

export interface FormApi<V extends Record<string, string>> {
  values: V;
  set: <K extends keyof V>(key: K, value: V[K]) => void;
  /** Props for a controlled input. */
  field: <K extends keyof V>(
    key: K,
  ) => { value: V[K]; onChange: (e: { target: { value: string } }) => void };
  status: FormStatus;
  /** The message shown under the form (first error only, as today). */
  error: string;
  setError: (message: string) => void;
  /** Validates, then runs `action` (a placeholder API call). Resolves true on success. */
  submit: (action: (values: V) => Promise<ApiResult<unknown>>) => Promise<boolean>;
  reset: (values: V) => void;
}

/**
 * The one form helper of the booking pages: controlled values, a validator, and an
 * idle → submitting → success | error status around the API call.
 */
export function useForm<V extends Record<string, string>>(
  initial: V,
  validate: Validate<V>,
): FormApi<V> {
  const [values, setValues] = useState<V>(initial);
  const [status, setStatus] = useState<FormStatus>('idle');
  const [error, setErrorState] = useState('');

  const set = useCallback(<K extends keyof V>(key: K, value: V[K]) => {
    setValues((v) => ({ ...v, [key]: value }));
  }, []);

  const setError = useCallback((message: string) => {
    setErrorState(message);
    setStatus(message ? 'error' : 'idle');
  }, []);

  const field = <K extends keyof V>(key: K) => ({
    value: values[key],
    onChange: (e: { target: { value: string } }) => set(key, e.target.value as V[K]),
  });

  const submit = async (action: (values: V) => Promise<ApiResult<unknown>>) => {
    const problem = validate(values);
    if (problem) {
      setError(problem);
      return false;
    }
    setErrorState('');
    setStatus('submitting');
    const res = await action(values);
    if (!res.ok) {
      setErrorState(res.error.message);
      setStatus('error');
      return false;
    }
    setStatus('success');
    return true;
  };

  const reset = useCallback((v: V) => {
    setValues(v);
    setErrorState('');
    setStatus('idle');
  }, []);

  return { values, set, field, status, error, setError, submit, reset };
}
