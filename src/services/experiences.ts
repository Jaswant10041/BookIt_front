import { api } from './api';

export async function fetchExperiences() {
  const res = await api.get('/experiences');
  return res.data;
}

export async function fetchExperience(id: string) {
  const res = await api.get(`/experiences/${id}`);
  return res.data;
}
