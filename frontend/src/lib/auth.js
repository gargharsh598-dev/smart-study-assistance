import api from './api';

export async function register(name, email, password) {
  const { data } = await api.post('/auth/register', { name, email, password });
  localStorage.setItem('token', data.token);
  return data.user;
}

export async function login(email, password) {
  const { data } = await api.post('/auth/login', { email, password });
  localStorage.setItem('token', data.token);
  return data.user;
}

export function logout() { localStorage.removeItem('token'); }

export function isAuthed() { return Boolean(localStorage.getItem('token')); }
