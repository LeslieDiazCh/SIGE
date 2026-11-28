import { InsigniaEstado } from '../ui/Insignia';
import { formatearNota } from '../../utils/formato';

export function TablaNotas({ matriculas, columnaPrincipal, renderAcciones }) {
  return (
    <div className="tabla-contenedor">
      <table className="tabla">
        <thead>
          <tr>
            <th scope="col">{columnaPrincipal.titulo}</th>
            <th scope="col" className="numero">
              Prácticas (30%)
            </th>
            <th scope="col" className="numero">
              Parcial (30%)
            </th>
            <th scope="col" className="numero">
              Final (40%)
            </th>
            <th scope="col" className="numero">
              Promedio
            </th>
            <th scope="col">Estado</th>
            {renderAcciones && (
              <th scope="col">
                <span className="sr-only">Acciones</span>
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {matriculas.map((matricula) => (
            <tr key={matricula.id}>
              <td>{columnaPrincipal.render(matricula)}</td>
              <td className="numero">{formatearNota(matricula.notaPracticas)}</td>
              <td className="numero">{formatearNota(matricula.notaParcial)}</td>
              <td className="numero">{formatearNota(matricula.notaFinal)}</td>
              <td className="numero">
                <strong>{formatearNota(matricula.promedio)}</strong>
              </td>
              <td>
                <InsigniaEstado estado={matricula.estado} />
              </td>
              {renderAcciones && <td>{renderAcciones(matricula)}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
