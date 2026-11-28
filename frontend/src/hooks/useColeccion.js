import { useCallback, useEffect, useReducer, useState } from 'react';
import { ACCIONES, coleccionReducer, estadoInicialColeccion } from '../reducers/coleccionReducer';

export function useColeccion(cargarElementos) {
  const [estado, dispatch] = useReducer(coleccionReducer, estadoInicialColeccion);
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let vigente = true;
    cargarElementos()
      .then((elementos) => vigente && dispatch({ type: ACCIONES.CARGA_EXITOSA, payload: elementos }))
      .catch((error) => vigente && dispatch({ type: ACCIONES.CARGA_FALLIDA, payload: error.message }));
    return () => {
      vigente = false;
    };
  }, [cargarElementos, version]);

  const recargar = useCallback(() => {
    dispatch({ type: ACCIONES.CARGA_INICIADA });
    setVersion((actual) => actual + 1);
  }, []);

  const agregar = useCallback((elemento) => dispatch({ type: ACCIONES.AGREGADO, payload: elemento }), []);
  const actualizar = useCallback((elemento) => dispatch({ type: ACCIONES.ACTUALIZADO, payload: elemento }), []);
  const eliminar = useCallback((id) => dispatch({ type: ACCIONES.ELIMINADO, payload: id }), []);

  return {
    elementos: estado.elementos,
    cargando: estado.estado === 'cargando' || estado.estado === 'inactivo',
    error: estado.error,
    recargar,
    agregar,
    actualizar,
    eliminar,
  };
}
