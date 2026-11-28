import { Search } from 'lucide-react';

export function BuscadorEstudiantes({ busqueda, onBuscar, estado, onFiltrarEstado, estados }) {
  return (
    <>
      <div className="con-icono">
        <Search size={18} aria-hidden="true" />
        <label htmlFor="buscar-estudiante" className="sr-only">
          Buscar estudiante por nombre o código
        </label>
        <input
          id="buscar-estudiante"
          type="search"
          className="control"
          placeholder="Buscar por nombre, apellido o código..."
          value={busqueda}
          onChange={(evento) => onBuscar(evento.target.value)}
        />
      </div>
      <label htmlFor="filtrar-estado" className="sr-only">
        Filtrar por estado
      </label>
      <select id="filtrar-estado" className="control" value={estado} onChange={(evento) => onFiltrarEstado(evento.target.value)}>
        <option value="">Todos los estados</option>
        {estados.map((opcion) => (
          <option key={opcion.codigo} value={opcion.codigo}>
            {opcion.descripcion}
          </option>
        ))}
      </select>
    </>
  );
}
