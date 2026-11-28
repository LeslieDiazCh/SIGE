import { http } from './http';

const BASE = '/api/estudiantes';

export const estudianteService = {
  listar: () => http.get(BASE),
  listarActivos: () => http.get(`${BASE}?estado=ACTIVO`),
  obtener: (id) => http.get(`${BASE}/${id}`),
  crear: (estudiante) => http.post(BASE, estudiante),
  actualizar: (id, estudiante) => http.put(`${BASE}/${id}`, estudiante),
  eliminar: (id) => http.delete(`${BASE}/${id}`),
};
