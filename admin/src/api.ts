import { request } from '../../shared/request';

const apiBase = import.meta.env.VITE_API_BASE || '/api';

export function api<T>(path: string, options?: RequestInit) {
  return request<T>(`${apiBase}${path}`, options);
}
