import { Info } from 'lucide-react';
import { Campo } from '../ui/Campo';
import { AccionesFormulario, ErrorFormulario } from '../ui/AccionesFormulario';
import { useFormulario } from '../../hooks/useFormulario';
import { useEnvioFormulario } from '../../hooks/useEnvioFormulario';
import { validarDocente } from '../../utils/validaciones';

const VALORES_VACIOS = {
  codigo: '',
  nombres: '',
  apellidoPaterno: '',
  apellidoMaterno: '',
  dni: '',
  correo: '',
  telefono: '',
  facultad: '',
  categoria: '',
};

function valoresDesde(docente) {
  if (!docente) return VALORES_VACIOS;
  return {
    codigo: docente.codigo,
    nombres: docente.nombres,
    apellidoPaterno: docente.apellidoPaterno,
    apellidoMaterno: docente.apellidoMaterno,
    dni: docente.dni,
    correo: docente.correo,
    telefono: docente.telefono ?? '',
    facultad: docente.facultad,
    categoria: docente.categoria,
  };
}

function construirSolicitud(valores) {
  return {
    codigo: valores.codigo.trim().toUpperCase(),
    nombres: valores.nombres.trim(),
    apellidoPaterno: valores.apellidoPaterno.trim(),
    apellidoMaterno: valores.apellidoMaterno.trim(),
    dni: valores.dni.trim(),
    correo: valores.correo.trim().toLowerCase(),
    telefono: valores.telefono.trim() || null,
    facultad: valores.facultad,
    categoria: valores.categoria,
  };
}

export function DocenteForm({ docente, catalogos, onGuardar, onCancelar }) {
  const formulario = useFormulario(valoresDesde(docente), validarDocente);
  const { valores, control, errorDe } = formulario;
  const { enviando, errorGeneral, enviar } = useEnvioFormulario(formulario);
  const esNuevo = !docente;

  return (
    <form className="formulario" onSubmit={enviar(() => onGuardar(construirSolicitud(valores)))} noValidate>
      <ErrorFormulario mensaje={errorGeneral} />

      <Campo etiqueta="Código docente" requerido error={errorDe('codigo')} ayuda="Letra D seguida de 5 dígitos">
        <input {...control('codigo', { maxLength: 6, placeholder: 'D10234', 'data-filtro': 'mayusculas', autoComplete: 'off' })} />
      </Campo>

      <Campo etiqueta="Categoría" requerido error={errorDe('categoria')}>
        <select {...control('categoria')}>
          <option value="">Seleccione una categoría</option>
          {catalogos.categoriasDocente.map((categoria) => (
            <option key={categoria.codigo} value={categoria.codigo}>
              {categoria.descripcion}
            </option>
          ))}
        </select>
      </Campo>

      <Campo etiqueta="Nombres" requerido completo error={errorDe('nombres')}>
        <input {...control('nombres', { maxLength: 60, autoComplete: 'off' })} />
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

      <Campo etiqueta="Teléfono celular" error={errorDe('telefono')} ayuda="Opcional">
        <input {...control('telefono', { inputMode: 'numeric', maxLength: 9, placeholder: '9XXXXXXXX', 'data-filtro': 'digitos' })} />
      </Campo>

      <Campo etiqueta="Correo institucional" requerido error={errorDe('correo')}>
        <input {...control('correo', { type: 'email', maxLength: 100, placeholder: 'usuario@unmsm.edu.pe', autoComplete: 'off' })} />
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

      {esNuevo && (
        <p className="nota-informativa">
          <Info size={16} aria-hidden="true" />
          Se creará una cuenta de acceso para el docente: el usuario será su código y la contraseña inicial su DNI.
        </p>
      )}

      <AccionesFormulario enviando={enviando} textoGuardar={esNuevo ? 'Registrar docente' : 'Guardar cambios'} onCancelar={onCancelar} />
    </form>
  );
}
