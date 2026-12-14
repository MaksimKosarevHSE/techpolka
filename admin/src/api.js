import { request } from '../../shared/request.js';

const apiBase = import.meta.env.VITE_API_BASE || '/api';

export function api(path, options) {
  return request(`${apiBase}${path}`, options);
}
