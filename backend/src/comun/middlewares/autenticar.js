import { NoAutenticado } from '../errores/errores.js';
import { COOKIE_ACCESO, leerTokenAcceso } from '../seguridad/tokenAcceso.js';

// Exige un token de acceso válido y deja en req.usuario quién hace la petición.
export function autenticar(req, res, next) {
  try {
    req.usuario = leerTokenAcceso(req.cookies[COOKIE_ACCESO]);
  } catch {
    // Sin cookie, caducado o manipulado: la respuesta es la misma, sin dar pistas.
    throw new NoAutenticado();
  }
  next();
}
