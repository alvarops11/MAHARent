import { entorno } from '../config/entorno.js';
import { SinPermiso } from '../errores/errores.js';

const METODOS_QUE_MODIFICAN = ['POST', 'PUT', 'PATCH', 'DELETE'];

// Protección CSRF (T-16, apartado 8): solo la web de MAHARent puede modificar datos.
export function comprobarOrigen(req, res, next) {
  if (METODOS_QUE_MODIFICAN.includes(req.method) && req.get('Origin') !== entorno.urlFrontend) {
    throw new SinPermiso('La petición no viene de la web de MAHARent.');
  }
  next();
}
