import { api } from './api';

export async function validatePromo(code: string, amount: number) {
  const res = await api.post('/promo/validate', { code, amount });
  return res.data;
}
