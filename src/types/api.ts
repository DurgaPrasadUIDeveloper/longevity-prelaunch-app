/** Result of every API call: either data or a typed error. Services never throw. */
export type ApiResult<T> = { ok: true; data: T } | { ok: false; error: ApiError };

export interface ApiError {
  kind: 'config' | 'network' | 'timeout' | 'http' | 'parse';
  message: string;
  /** HTTP status when kind is 'http'. */
  status?: number;
}
