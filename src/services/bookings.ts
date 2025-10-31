import { api } from './api';

export async function createBooking(payload: any) {
  const res = await api.post('/bookings', payload);
  return res.data;
}
