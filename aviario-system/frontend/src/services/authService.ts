import api from './api';

interface LoginPayload {
  email: string;
  password: string;
}

export function login(email: string, password: string) {
  return api.post('/auth/login', { email, password });
}

export function logout() {
  localStorage.removeItem('criatorio_token');
  localStorage.removeItem('criatorio_user');
}

export function saveSession(token: string, userName: string) {
  localStorage.setItem('criatorio_token', token);
  localStorage.setItem('criatorio_user', userName);
}

export function getSessionUser() {
  return localStorage.getItem('criatorio_user');
}
