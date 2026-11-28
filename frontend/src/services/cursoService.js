import { http } from './http';

const BASE = '/api/cursos';

export const cursoService = {
  listar: () => http.get(BASE),
  obtener: (id) => http.get(`${BASE}/${id}`),
  crear: (curso) => http.post(BASE, curso),
  actualizar: (id, curso) => http.put(`${BASE}/${id}`, curso),
  eliminar: (id) => http.delete(`${BASE}/${id}`),
  listarMatriculas: (id) => http.get(`${BASE}/${id}/matriculas`),
  matricular: (id, estudianteId) => http.post(`${BASE}/${id}/matriculas`, { estudianteId }),
};
