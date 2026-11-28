import { Campo } from '../ui/Campo';
import { AccionesFormulario, ErrorFormulario } from '../ui/AccionesFormulario';
import { useFormulario } from '../../hooks/useFormulario';
import { useEnvioFormulario } from '../../hooks/useEnvioFormulario';
import { validarCurso } from '../../utils/validaciones';
import { PERIODO_ACADEMICO } from '../layout/navegacion';

const VALORES_VACIOS = {
  codigo: '',
  nombre: '',
  creditos: '3',
  ciclo: '1',
  periodo: PERIODO_ACADEMICO,
  vacantes: '30',
  facultad: '',
  docenteId: '',
};

function valoresDesde(curso) {
  if (!curso) return VALORES_VACIOS;
  return {
    codigo: curso.codigo,
    nombre: curso.nombre,
    creditos: String(curso.creditos),
    ciclo: String(curso.ciclo),
    periodo: curso.periodo,
    vacantes: String(curso.vacantes),
    facultad: curso.facultad,
    docenteId: curso.docenteId ? String(curso.docenteId) : '',
  };
}

function construirSolicitud(valores) {
  return {
    codigo: valores.codigo.trim().toUpperCase(),
    nombre: valores.nombre.trim(),
    creditos: Number(valores.creditos),
    ciclo: Number(valores.ciclo),
    periodo: valores.periodo.trim().toUpperCase(),
    vacantes: Number(valores.vacantes),
    facultad: valores.facultad,
    docenteId: valores.docenteId ? Number(valores.docenteId) : null,
  };
}

export function CursoForm({ curso, catalogos, docentes, onGuardar, onCancelar }) {
  const formulario = useFormulario(valoresDesde(curso), validarCurso);
  const { valores, control, errorDe } = formulario;
  const { enviando, errorGeneral, enviar } = useEnvioFormulario(formulario);

  return (
    <form className="formulario" onSubmit={enviar(() => onGuardar(construirSolicitud(valores)))} noValidate>
      <ErrorFormulario mensaje={errorGeneral} />

      <Campo etiqueta="Código del curso" requerido error={errorDe('codigo')} ayuda="Ej. SIS301">
        <input {...control('codigo', { maxLength: 6, 'data-filtro': 'mayusculas', autoComplete: 'off' })} />
      </Campo>

      <Campo etiqueta="Periodo académico" requerido error={errorDe('periodo')} ayuda="Formato AAAA-I o AAAA-II">
        <input {...control('periodo', { maxLength: 7, 'data-filtro': 'mayusculas' })} />
      </Campo>

      <Campo etiqueta="Nombre del curso" requerido completo error={errorDe('nombre')}>
        <input {...control('nombre', { maxLength: 100, autoComplete: 'off' })} />
      </Campo>

      <Campo etiqueta="Créditos" requerido error={errorDe('creditos')}>
        <input {...control('creditos', { type: 'number', min: 1, max: 6, step: 1 })} />
      </Campo>

      <Campo etiqueta="Ciclo" requerido error={errorDe('ciclo')}>
        <input {...control('ciclo', { type: 'number', min: 1, max: 12, step: 1 })} />
      </Campo>

      <Campo etiqueta="Vacantes" requerido error={errorDe('vacantes')}>
        <input {...control('vacantes', { type: 'number', min: 5, max: 60, step: 1 })} />
      </Campo>

      <Campo etiqueta="Facultad" requerido error={errorDe('facultad')}>
        <select {...control('facultad')}>
          <option value="">Seleccione una facultad</option>
          {catalogos.facultades.map((facultad) => (
            <option key={facultad.codigo} value={facultad.codigo}>
              {facultad.descripcion}
            </option>
          ))}
        </select>
      </Campo>

      <Campo etiqueta="Docente responsable" completo error={errorDe('docenteId')} ayuda="Puede asignarlo más adelante">
        <select {...control('docenteId')}>
          <option value="">Sin docente asignado</option>
          {docentes.map((docente) => (
            <option key={docente.id} value={docente.id}>
              {docente.nombreCompleto} ({docente.codigo})
            </option>
          ))}
        </select>
      </Campo>

      <AccionesFormulario enviando={enviando} textoGuardar={curso ? 'Guardar cambios' : 'Registrar curso'} onCancelar={onCancelar} />
    </form>
  );
}
