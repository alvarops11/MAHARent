import { randomUUID } from 'node:crypto';

import jwt from 'jsonwebtoken';

import { entorno } from '../config/entorno.js';

export const COOKIE_ACCESO = 'token_acceso';

// Condiciones del token de acceso (T-14, apartado 5.1).
const ALGORITMO = 'HS256';
const EMISOR = 'maharent-api';
const DESTINATARIO = 'maharent-web';
const DURACION = '15m';

// empresaId solo existe en las cuentas de empresa.
export function firmarTokenAcceso({ usuarioId, rol, empresaId }) {
  return jwt.sign({ rol, empresaId }, entorno.claveJwt, {
    algorithm: ALGORITMO,
    subject: usuarioId,
    issuer: EMISOR,
    audience: DESTINATARIO,
    expiresIn: DURACION,
    jwtid: randomUUID(),
  });
}

// Lanza un error si el token ha caducado, está manipulado o no es para esta API.
export function leerTokenAcceso(token) {
  const { sub, rol, empresaId } = jwt.verify(token, entorno.claveJwt, {
    algorithms: [ALGORITMO],
    issuer: EMISOR,
    audience: DESTINATARIO,
  });
  return { usuarioId: sub, rol, empresaId };
}
