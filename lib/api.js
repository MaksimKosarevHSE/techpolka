import { request } from '../shared/request.js';

export function api(path) {
  const apiUrl = process.env.API_URL || 'http://127.0.0.1:4000';
  return request(`${apiUrl}/api${path}`);
}
