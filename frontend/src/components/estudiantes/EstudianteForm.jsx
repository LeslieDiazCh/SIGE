import { Info } from 'lucide-react';
import { Campo } from '../ui/Campo';
import { AccionesFormulario, ErrorFormulario } from '../ui/AccionesFormulario';
import { useFormulario } from '../../hooks/useFormulario';
import { useEnvioFormulario } from '../../hooks/useEnvioFormulario';
import { validarEstudiante } from '../../utils/validaciones';
import { fechaLocalHoy } from '../../utils/formato';

const VALORES_VACIOS = {
  codigo: '',
  nombres: '',
  apellidoPaterno: '',
  apellidoMaterno: '',
  dni: '',
  correo: '',
  telefono: '',
  fechaNacimiento: '',
  facultad: '',
  escuela: '',
  ciclo: '1',
  estado: 'ACTIVO',
};

function valoresDesde(estudiante) {
  if (!estudiante) return VALORES_VACIOS;
  return {
    codigo: estudiante.codigo,
    nombres: estudiante.nombres,
    apellidoPaterno: estudiante.apellidoPaterno,
    apellidoMaterno: estudiante.apellidoMaterno,
    dni: estudiante.dni,
    correo: estudiante.correo,
    telefono: estudiante.telefono ?? '',
    fechaNacimiento: estudiante.fechaNacimiento,
    facultad: estudiante.facultad,
    escuela: estudiante.escuela,
    ciclo: String(estudiante.ciclo),
    estado: estudiante.estado,
  };
}

function construirSolicitud(valores) {
  return {
    codigo: valores.codigo.trim(),
    nombres: valores.nombres.trim(),
    apellidoPaterno: valores.apellidoPaterno.trim(),
    apellidoMaterno: valores.apellidoMaterno.trim(),
    dni: valores.dni.trim(),
    correo: valores.correo.trim().toLowerCase(),
    telefono: valores.telefono.trim() || null,
    fechaNacimiento: valores.fechaNacimiento,
    facultad: valores.facultad,
    escuela: valores.escuela.trim(),
    ciclo: Number(valores.ciclo),
    estado: valores.estado,
  };
}

const HOY = fechaLocalHoy();

export function EstudianteForm({ estudiante, catalogos, onGuardar, onCancelar }) {
  const formulario = useFormulario(valoresDesde(estudiante), validarEstudiante);
  const { valores, control, errorDe } = formulario;
  const { enviando, errorGeneral, enviar } = useEnvioFormulario(formulario);
  const esNuevo = !estudiante;

  return (
    <form className="formulario" onSubmit={enviar(() => onGuardar(construirSolicitud(valores)))} noValidate>
      <ErrorFormulario mensaje={errorGeneral} />

      <Campo etiqueta="Código universitario" requerido error={errorDe('codigo')} ayuda="8 dígitos, inicia con el año de ingreso">
        <input {...control('codigo', { inputMode: 'numeric', maxLength: 8, placeholder: '20231045', 'data-filtro': 'digitos' })} />
      </Campo>

      <Campo etiqueta="Estado" requerido error={errorDe('estado')}>
        <select {...control('estado')}>
          {catalogos.estadosEstudiante.map((estado) => (
            <option key={estado.codigo} value={estado.codigo}>
              {estado.descripcion}
            </option>
          ))}
        </select>
      </Campo>

      <Campo etiqueta="Nombres" requerido completo error={errorDe('nombres')}>
        <input {...control('nombres', { maxLength: 60, autoComplete: 'off', placeholder: 'Ej. Luis Ángel' })} />
      </Campo>

      <Campo etiqueta="Apellido paterno" requerido error={errorDe('apellidoPaterno')}>
        <input {...control('apellidoPaterno', { maxLength: 40, autoComplete: 'off' })} />
      </Campo>

      <Campo etiqueta="Apellido materno" requerido error={errorDe('apellidoMaterno')}>
        <input {...control('apellidoMaterno', { maxLength: 40, autoComplete: 'off' })} />
      </Campo>

      <Campo etiqueta="DNI" requerido error={errorDe('dni')}>
        <input {...control('dni', { inputMode: 'numeric', maxLength: 8, placeholder: '8 dígitos', 'data-filtro': 'digitos' })} />
      </Campo>

      <Campo etiqueta="Fecha de nacimiento" requerido error={errorDe('fechaNacimiento')}>
        <input {...control('fechaNacimiento', { type: 'date', max: HOY })} />
      </Campo>

      <Campo etiqueta="Correo institucional" requerido error={errorDe('correo')}>
        <input {...control('correo', { type: 'email', maxLength: 100, placeholder: 'usuario@unmsm.edu.pe', autoComplete: 'off' })} />
      </Campo>

      <Campo etiqueta="Teléfono celular" error={errorDe('telefono')} ayuda="Opcional">
        <input {...control('telefono', { inputMode: 'numeric', maxLength: 9, placeholder: '9XXXXXXXX', 'data-filtro': 'digitos' })} />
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

      <Campo etiqueta="Escuela profesional" requerido error={errorDe('escuela')}>
        <input {...control('escuela', { maxLength: 100, placeholder: 'Ej. Ingeniería de Software' })} />
      </Campo>

      <Campo etiqueta="Ciclo" requerido error={errorDe('ciclo')}>
        <select {...control('ciclo')}>
          {Array.from({ length: 12 }, (_, indice) => indice + 1).map((ciclo) => (
            <option key={ciclo} value={ciclo}>
              Ciclo {ciclo}
            </option>
          ))}
        </select>
      </Campo>

      {esNuevo && (
        <p className="nota-informativa">
          <Info size={16} aria-hidden="true" />
          Se creará una cuenta de acceso para el estudiante: el usuario será su código y la contraseña inicial su DNI.
        </p>
      )}

      <AccionesFormulario enviando={enviando} textoGuardar={esNuevo ? 'Registrar estudiante' : 'Guardar cambios'} onCancelar={onCancelar} />
    </form>
  );
}
