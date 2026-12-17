import { request } from '../shared/request';

export function api<T>(path: string) {
  const apiUrl = process.env.API_URL || 'http://127.0.0.1:4000';
  return request<T>(`${apiUrl}/api${path}`);
}
