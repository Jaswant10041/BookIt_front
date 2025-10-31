import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'https://bookit-15n8.onrender.com/api';

export const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
});
