import { useCallback, useEffect, useState } from 'react';

const ESTADO_INICIAL = { datos: null, cargando: true, error: null };

export function useSolicitud(funcion) {
  const [estado, setEstado] = useState(ESTADO_INICIAL);
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let vigente = true;
    funcion()
      .then((datos) => vigente && setEstado({ datos, cargando: false, error: null }))
      .catch((error) => vigente && setEstado((actual) => ({ ...actual, cargando: false, error: error.message })));
    return () => {
      vigente = false;
    };
  }, [funcion, version]);

  const recargar = useCallback(() => {
    setEstado((actual) => ({ ...actual, cargando: true, error: null }));
    setVersion((actual) => actual + 1);
  }, []);

  const setDatos = useCallback((actualizar) => {
    setEstado((actual) => ({
      ...actual,
      datos: typeof actualizar === 'function' ? actualizar(actual.datos) : actualizar,
    }));
  }, []);

  return { ...estado, setDatos, recargar };
}
