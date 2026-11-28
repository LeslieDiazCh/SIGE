import { calcularEdad } from './formato';

const PATRONES = {
  nombre: /^\s*[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+(?:[\s'-]+[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+)*\s*$/,
  dni: /^\d{8}$/,
  telefono: /^9\d{8}$/,
  correo: /^[a-zA-Z0-9._%+-]+@unmsm\.edu\.pe$/i,
  codigoEstudiante: /^(19|20)\d{6}$/,
  codigoDocente: /^D\d{5}$/,
  codigoCurso: /^[A-Z]{2,3}\d{3}$/,
  periodo: /^20\d{2}-(I|II)$/,
  nota: /^\d{1,2}(\.\d{1,2})?$/,
};

const vacio = (valor) => valor === undefined || valor === null || String(valor).trim() === '';

function validarNombre(valor, etiqueta, maximo, plural = false) {
  if (vacio(valor)) return `${etiqueta} ${plural ? 'son obligatorios' : 'es obligatorio'}`;
  const limpio = valor.trim();
  if (limpio.length < 2 || limpio.length > maximo) {
    return `${etiqueta} ${plural ? 'deben' : 'debe'} tener entre 2 y ${maximo} caracteres`;
  }
  if (!PATRONES.nombre.test(limpio)) return `${etiqueta} solo ${plural ? 'pueden' : 'puede'} contener letras`;
  return null;
}

function validarRangoEntero(valor, etiqueta, minimo, maximo) {
  if (vacio(valor)) return `${etiqueta} es obligatorio`;
  const numero = Number(valor);
  if (!Number.isInteger(numero) || numero < minimo || numero > maximo) {
    return `${etiqueta} debe estar entre ${minimo} y ${maximo}`;
  }
  return null;
}

function validarDatosPersonales(valores) {
  return {
    nombres: validarNombre(valores.nombres, 'Los nombres', 60, true),
    apellidoPaterno: validarNombre(valores.apellidoPaterno, 'El apellido paterno', 40),
    apellidoMaterno: validarNombre(valores.apellidoMaterno, 'El apellido materno', 40),
    dni: vacio(valores.dni)
      ? 'El DNI es obligatorio'
      : !PATRONES.dni.test(valores.dni.trim())
        ? 'El DNI debe tener exactamente 8 dígitos'
        : null,
    correo: vacio(valores.correo)
      ? 'El correo es obligatorio'
      : !PATRONES.correo.test(valores.correo.trim())
        ? 'Debe registrar el correo institucional (@unmsm.edu.pe)'
        : null,
    telefono:
      !vacio(valores.telefono) && !PATRONES.telefono.test(valores.telefono.trim())
        ? 'El teléfono debe tener 9 dígitos e iniciar con 9'
        : null,
    facultad: vacio(valores.facultad) ? 'La facultad es obligatoria' : null,
  };
}

function soloErrores(errores) {
  return Object.fromEntries(Object.entries(errores).filter(([, mensaje]) => mensaje));
}

export function validarEstudiante(valores) {
  const edad = calcularEdad(valores.fechaNacimiento);
  return soloErrores({
    codigo: vacio(valores.codigo)
      ? 'El código es obligatorio'
      : !PATRONES.codigoEstudiante.test(valores.codigo.trim())
        ? 'El código debe tener 8 dígitos e iniciar con el año de ingreso (ej. 20231045)'
        : null,
    ...validarDatosPersonales(valores),
    fechaNacimiento: vacio(valores.fechaNacimiento)
      ? 'La fecha de nacimiento es obligatoria'
      : edad === null || edad < 15 || edad > 80
        ? 'El estudiante debe tener entre 15 y 80 años'
        : null,
    escuela: vacio(valores.escuela)
      ? 'La escuela profesional es obligatoria'
      : valores.escuela.trim().length < 3 || valores.escuela.trim().length > 100
        ? 'La escuela profesional debe tener entre 3 y 100 caracteres'
        : null,
    ciclo: validarRangoEntero(valores.ciclo, 'El ciclo', 1, 12),
    estado: vacio(valores.estado) ? 'El estado es obligatorio' : null,
  });
}

export function validarDocente(valores) {
  return soloErrores({
    codigo: vacio(valores.codigo)
      ? 'El código es obligatorio'
      : !PATRONES.codigoDocente.test(valores.codigo.trim().toUpperCase())
        ? 'El código debe iniciar con D seguido de 5 dígitos (ej. D10234)'
        : null,
    ...validarDatosPersonales(valores),
    categoria: vacio(valores.categoria) ? 'La categoría es obligatoria' : null,
  });
}

export function validarCurso(valores) {
  return soloErrores({
    codigo: vacio(valores.codigo)
      ? 'El código es obligatorio'
      : !PATRONES.codigoCurso.test(valores.codigo.trim().toUpperCase())
        ? 'Use 2 o 3 letras seguidas de 3 dígitos (ej. SIS301)'
        : null,
    nombre: vacio(valores.nombre)
      ? 'El nombre es obligatorio'
      : valores.nombre.trim().length < 3 || valores.nombre.trim().length > 100
        ? 'El nombre debe tener entre 3 y 100 caracteres'
        : null,
    creditos: validarRangoEntero(valores.creditos, 'Los créditos', 1, 6),
    ciclo: validarRangoEntero(valores.ciclo, 'El ciclo', 1, 12),
    periodo: vacio(valores.periodo)
      ? 'El periodo es obligatorio'
      : !PATRONES.periodo.test(valores.periodo.trim().toUpperCase())
        ? 'Use el formato AAAA-I o AAAA-II (ej. 2026-II)'
        : null,
    vacantes: validarRangoEntero(valores.vacantes, 'Las vacantes', 5, 60),
    facultad: vacio(valores.facultad) ? 'La facultad es obligatoria' : null,
  });
}

export function validarNota(valor) {
  if (vacio(valor)) return null;
  const texto = String(valor).trim();
  if (!PATRONES.nota.test(texto)) return 'Máximo 2 decimales';
  const numero = Number(texto);
  if (numero < 0 || numero > 20) return 'Entre 0 y 20';
  return null;
}
