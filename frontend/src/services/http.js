const API_URL = (import.meta.env.VITE_API_URL ?? '').replace(/\/$/, '');
const CSRF_COOKIE = 'XSRF-TOKEN';
const CSRF_HEADER = 'X-XSRF-TOKEN';
const METODOS_SEGUROS = ['GET', 'HEAD', 'OPTIONS'];
const RUTAS_SIN_REDIRECCION = ['/api/auth/login', '/api/auth/me'];

let manejadorSesionInvalida = null;

export class ApiError extends Error {
  constructor(status, message, { code, fieldErrors } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.fieldErrors = fieldErrors ?? {};
  }
}

export function alPerderSesion(manejador) {
  manejadorSesionInvalida = manejador;
}

function leerCookie(nombre) {
  const entrada = document.cookie.split('; ').find((cookie) => cookie.startsWith(`${nombre}=`));
  return entrada ? decodeURIComponent(entrada.slice(nombre.length + 1)) : null;
}

async function obtenerTokenCsrf() {
  const existente = leerCookie(CSRF_COOKIE);
  if (existente) {
    return existente;
  }
  await fetch(`${API_URL}/api/auth/csrf`, { credentials: 'include' });
  return leerCookie(CSRF_COOKIE);
}

async function leerCuerpo(respuesta) {
  const tipo = respuesta.headers.get('content-type') ?? '';
  if (!tipo.includes('application/json')) {
    return null;
  }
  try {
    return await respuesta.json();
  } catch {
    return null;
  }
}

function mensajePorEstado(status) {
  if (status === 404) return 'El recurso solicitado no existe.';
  if (status === 403) return 'No tiene permisos para realizar esta operación.';
  if (status >= 500) return 'El servidor no pudo procesar la solicitud. Intente nuevamente.';
  return 'No se pudo completar la solicitud.';
}

export async function solicitar(ruta, { method = 'GET', body } = {}) {
  const metodo = method.toUpperCase();
  const headers = { Accept: 'application/json' };

  if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }

  let respuesta;
  try {
    if (!METODOS_SEGUROS.includes(metodo)) {
      const token = await obtenerTokenCsrf();
      if (token) {
        headers[CSRF_HEADER] = token;
      }
    }
    respuesta = await fetch(`${API_URL}${ruta}`, {
      method: metodo,
      headers,
      credentials: 'include',
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError(0, 'No se pudo conectar con el servidor. Verifique su conexión o que el backend esté en ejecución.', {
      code: 'SIN_CONEXION',
    });
  }

  const datos = await leerCuerpo(respuesta);

  if (!respuesta.ok) {
    const error = new ApiError(respuesta.status, datos?.message ?? mensajePorEstado(respuesta.status), {
      code: datos?.code,
      fieldErrors: datos?.fieldErrors,
    });
    if (respuesta.status === 401 && !RUTAS_SIN_REDIRECCION.includes(ruta) && manejadorSesionInvalida) {
      manejadorSesionInvalida(error);
    }
    throw error;
  }

  return datos;
}

export const http = {
  get: (ruta) => solicitar(ruta),
  post: (ruta, body) => solicitar(ruta, { method: 'POST', body }),
  put: (ruta, body) => solicitar(ruta, { method: 'PUT', body }),
  delete: (ruta) => solicitar(ruta, { method: 'DELETE' }),
};
