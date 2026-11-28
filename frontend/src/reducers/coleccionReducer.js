export const ACCIONES = {
  CARGA_INICIADA: 'CARGA_INICIADA',
  CARGA_EXITOSA: 'CARGA_EXITOSA',
  CARGA_FALLIDA: 'CARGA_FALLIDA',
  AGREGADO: 'AGREGADO',
  ACTUALIZADO: 'ACTUALIZADO',
  ELIMINADO: 'ELIMINADO',
};

export const estadoInicialColeccion = {
  elementos: [],
  estado: 'inactivo',
  error: null,
};

export function coleccionReducer(estado, accion) {
  switch (accion.type) {
    case ACCIONES.CARGA_INICIADA:
      return { ...estado, estado: 'cargando', error: null };
    case ACCIONES.CARGA_EXITOSA:
      return { elementos: accion.payload, estado: 'exito', error: null };
    case ACCIONES.CARGA_FALLIDA:
      return { ...estado, estado: 'error', error: accion.payload };
    case ACCIONES.AGREGADO:
      return { ...estado, elementos: [accion.payload, ...estado.elementos] };
    case ACCIONES.ACTUALIZADO:
      return {
        ...estado,
        elementos: estado.elementos.map((elemento) => (elemento.id === accion.payload.id ? accion.payload : elemento)),
      };
    case ACCIONES.ELIMINADO:
      return { ...estado, elementos: estado.elementos.filter((elemento) => elemento.id !== accion.payload) };
    default:
      throw new Error(`Acción no soportada: ${accion.type}`);
  }
}
