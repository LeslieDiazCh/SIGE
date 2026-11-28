import { Pencil, Trash2 } from 'lucide-react';
import { InsigniaEstado } from '../ui/Insignia';
import { Persona } from '../ui/Persona';

export function TablaEstudiantes({ estudiantes, onEditar, onEliminar }) {
  return (
    <div className="tabla-contenedor">
      <table className="tabla">
        <thead>
          <tr>
            <th scope="col">Estudiante</th>
            <th scope="col">Código</th>
            <th scope="col">DNI</th>
            <th scope="col">Facultad / Escuela</th>
            <th scope="col" className="centro">
              Ciclo
            </th>
            <th scope="col">Estado</th>
            <th scope="col">
              <span className="sr-only">Acciones</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {estudiantes.map((estudiante) => (
            <tr key={estudiante.id}>
              <td>
                <Persona
                  nombre={`${estudiante.apellidoPaterno} ${estudiante.apellidoMaterno}, ${estudiante.nombres}`}
                  detalle={estudiante.correo}
                />
              </td>
              <td className="codigo">{estudiante.codigo}</td>
              <td>{estudiante.dni}</td>
              <td>
                <div>{estudiante.escuela}</div>
                <div className="persona__detalle">{estudiante.facultadNombre}</div>
              </td>
              <td className="centro">{estudiante.ciclo}</td>
              <td>
                <InsigniaEstado estado={estudiante.estado} descripcion={estudiante.estadoDescripcion} />
              </td>
              <td>
                <div className="tabla__acciones">
                  <button
                    type="button"
                    className="btn-icono btn-icono--editar"
                    onClick={() => onEditar(estudiante)}
                    aria-label={`Editar a ${estudiante.nombreCompleto}`}
                    title="Editar"
                  >
                    <Pencil size={17} />
                  </button>
                  <button
                    type="button"
                    className="btn-icono btn-icono--eliminar"
                    onClick={() => onEliminar(estudiante)}
                    aria-label={`Eliminar a ${estudiante.nombreCompleto}`}
                    title="Eliminar"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
