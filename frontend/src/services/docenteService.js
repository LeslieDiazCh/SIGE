import { http } from './http';

const BASE = '/api/docentes';

export const docenteService = {
  listar: () => http.get(BASE),
  crear: (docente) => http.post(BASE, docente),
  actualizar: (id, docente) => http.put(`${BASE}/${id}`, docente),
  eliminar: (id) => http.delete(`${BASE}/${id}`),
};
