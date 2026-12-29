// Único archivo de la web que llama a la API con fetch (T-08, apartado 7).

// En desarrollo, la web está en el puerto 8000 y la API en el 3000. En el resto de
// entornos comparten dirección, porque el servidor web reenvía /api/v1 a la API.
const PUERTO_WEB_DESARROLLO = '8000';
const URL_API =
  window.location.port === PUERTO_WEB_DESARROLLO ? 'http://localhost:3000/api/v1' : '/api/v1';

// Error que reciben las páginas: status y code dicen qué ha pasado, message se puede
// mostrar al usuario y details trae los campos que fallan, como { field, message }.
export class ErrorApi extends Error {
  constructor({ status, code, message, details = [] }) {
    super(message);
    this.name = 'ErrorApi';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

// Si varias peticiones reciben un 401 a la vez, todas esperan a la misma renovación.
let renovacion = null;

function renovarSesion() {
  renovacion ??= enviar('POST', '/auth/refresh').finally(() => {
    renovacion = null;
  });
  return renovacion;
}

// El token de acceso dura 15 minutos (T-14, apartado 5). Cuando caduca, la API responde 401:
// se pide otro y se repite la petición una sola vez, sin que el usuario lo note.
async function pedir(metodo, ruta, cuerpo) {
  try {
    return await enviar(metodo, ruta, cuerpo);
  } catch (error) {
    // En las rutas de /auth/ un 401 significa otra cosa, como una contraseña incorrecta.
    if (error.status !== 401 || ruta.startsWith('/auth/')) throw error;

    try {
      await renovarSesion();
    } catch (errorRenovacion) {
      // Si falla la conexión o el servidor, la sesión puede seguir abierta: no se da por cerrada.
      const { status } = errorRenovacion;
      throw status === 0 || status >= 500 ? errorRenovacion : error;
    }
    return enviar(metodo, ruta, cuerpo);
  }
}

// Devuelve los datos de la respuesta o lanza un ErrorApi.
async function enviar(metodo, ruta, cuerpo) {
  // credentials: 'include' hace que el navegador envíe la cookie de la sesión.
  const opciones = { method: metodo, credentials: 'include' };

  if (cuerpo !== undefined) {
    opciones.headers = { 'Content-Type': 'application/json' };
    opciones.body = JSON.stringify(cuerpo);
  }

  let respuesta;
  try {
    respuesta = await fetch(URL_API + ruta, opciones);
  } catch {
    throw new ErrorApi({
      status: 0,
      code: 'NETWORK_ERROR',
      message: 'No se ha podido conectar con el servidor. Revisa tu conexión e inténtalo de nuevo.',
    });
  }

  // 204: la operación ha ido bien y no hay nada que devolver.
  if (respuesta.status === 204) {
    return null;
  }

  // Si el cuerpo no es JSON, no lo ha enviado nuestra API: puede ser un error del servidor web.
  const contenido = await respuesta.json().catch(() => null);

  if (respuesta.ok && contenido?.success) {
    return contenido.data;
  }

  throw new ErrorApi({
    status: respuesta.status,
    code: contenido?.error?.code ?? 'INVALID_RESPONSE',
    message: contenido?.error?.message ?? 'Ha ocurrido un error. Inténtalo de nuevo más tarde.',
    details: contenido?.error?.details,
  });
}

export const api = {
  get: (ruta) => pedir('GET', ruta),
  post: (ruta, cuerpo) => pedir('POST', ruta, cuerpo),
  put: (ruta, cuerpo) => pedir('PUT', ruta, cuerpo),
  patch: (ruta, cuerpo) => pedir('PATCH', ruta, cuerpo),
  delete: (ruta) => pedir('DELETE', ruta),
};
