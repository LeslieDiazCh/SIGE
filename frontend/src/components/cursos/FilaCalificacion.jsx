import { useState } from 'react';
import { LoaderCircle, Save } from 'lucide-react';
import { InsigniaEstado } from '../ui/Insignia';
import { Persona } from '../ui/Persona';
import { calcularPromedio, estadoPorPromedio, formatearNota } from '../../utils/formato';
import { validarNota } from '../../utils/validaciones';

const CAMPOS = [
  { nombre: 'notaPracticas', etiqueta: 'Prácticas' },
  { nombre: 'notaParcial', etiqueta: 'Examen parcial' },
  { nombre: 'notaFinal', etiqueta: 'Examen final' },
];

const aTexto = (valor) => (valor === null || valor === undefined ? '' : String(Number(valor)));
const aNumero = (valor) => (valor.trim() === '' ? null : Number(valor));

function notasDesde(matricula) {
  return Object.fromEntries(CAMPOS.map(({ nombre }) => [nombre, aTexto(matricula[nombre])]));
}

export function FilaCalificacion({ matricula, onGuardar }) {
  const [guardadas, setGuardadas] = useState(() => notasDesde(matricula));
  const [notas, setNotas] = useState(guardadas);
  const [guardando, setGuardando] = useState(false);

  const errores = Object.fromEntries(CAMPOS.map(({ nombre }) => [nombre, validarNota(notas[nombre])]));
  const hayErrores = Object.values(errores).some(Boolean);
  const hayCambios = CAMPOS.some(({ nombre }) => notas[nombre] !== guardadas[nombre]);
  const promedio = hayErrores ? null : calcularPromedio(notas.notaPracticas, notas.notaParcial, notas.notaFinal);

  const cambiar = (nombre, valor) => {
    const limpio = valor.replace(',', '.').replace(/[^\d.]/g, '');
    setNotas((actuales) => ({ ...actuales, [nombre]: limpio }));
  };

  const guardar = async () => {
    setGuardando(true);
    const actualizada = await onGuardar(matricula, {
      notaPracticas: aNumero(notas.notaPracticas),
      notaParcial: aNumero(notas.notaParcial),
      notaFinal: aNumero(notas.notaFinal),
    }).catch(() => null);
    if (actualizada) {
      const normalizadas = notasDesde(actualizada);
      setGuardadas(normalizadas);
      setNotas(normalizadas);
    }
    setGuardando(false);
  };

  return (
    <tr>
      <td>
        <Persona nombre={matricula.estudianteNombre} detalle={matricula.estudianteCodigo} />
      </td>
      {CAMPOS.map(({ nombre, etiqueta }) => (
        <td key={nombre} className="numero">
          <input
            className="control nota-input"
            inputMode="decimal"
            maxLength={5}
            value={notas[nombre]}
            onChange={(evento) => cambiar(nombre, evento.target.value)}
            aria-label={`${etiqueta} de ${matricula.estudianteNombre}`}
            aria-invalid={errores[nombre] ? 'true' : 'false'}
            title={errores[nombre] ?? ''}
            placeholder="—"
          />
          {errores[nombre] && <div className="campo__error">{errores[nombre]}</div>}
        </td>
      ))}
      <td className="numero">
        <strong>{formatearNota(promedio)}</strong>
      </td>
      <td>
        <InsigniaEstado estado={estadoPorPromedio(promedio)} />
      </td>
      <td>
        <div className="tabla__acciones">
          <button
            type="button"
            className="btn btn--primario btn--pequeno"
            onClick={guardar}
            disabled={!hayCambios || hayErrores || guardando}
          >
            {guardando ? <LoaderCircle size={15} className="girando" aria-hidden="true" /> : <Save size={15} aria-hidden="true" />}
            Guardar
          </button>
        </div>
      </td>
    </tr>
  );
}
