import { http } from './http';

export const dashboardService = {
  resumen: () => http.get('/api/dashboard'),
};
