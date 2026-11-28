import { http } from './http';

let catalogosEnCache = null;

export const catalogoService = {
  obtener: () => {
    if (!catalogosEnCache) {
      catalogosEnCache = http.get('/api/catalogos').catch((error) => {
        catalogosEnCache = null;
        throw error;
      });
    }
    return catalogosEnCache;
  },
};
