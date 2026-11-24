import api from './api';
import type { Charity } from '../types';

/** Bust browser HTTP cache on the charities list (backend no longer sets long public max-age). */
export async function fetchCharityCatalog(): Promise<Charity[]> {
  const response = await api.get<{ charities: Charity[] }>('/charities', {
    params: { _: Date.now() },
    headers: { 'Cache-Control': 'no-cache', Pragma: 'no-cache' },
  });
  return response.data.charities;
}