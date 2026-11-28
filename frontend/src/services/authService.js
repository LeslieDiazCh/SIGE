import { http } from './http';

export const authService = {
  iniciarSesion: (credenciales) => http.post('/api/auth/login', credenciales),
  cerrarSesion: () => http.post('/api/auth/logout'),
  usuarioActual: () => http.get('/api/auth/me'),
};
