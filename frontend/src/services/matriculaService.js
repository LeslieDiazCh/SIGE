import { http } from './http';

export const matriculaService = {
  retirar: (id) => http.delete(`/api/matriculas/${id}`),
  calificar: (id, notas) => http.put(`/api/matriculas/${id}/calificacion`, notas),
  misCursos: () => http.get('/api/me/cursos'),
  misMatriculas: () => http.get('/api/me/matriculas'),
};
