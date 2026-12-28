import { rateLimit } from 'express-rate-limit';

import { DemasiadasPeticiones } from '../errores/errores.js';

const QUINCE_MINUTOS_MS = 15 * 60 * 1000;
const INTENTOS_FALLIDOS = 5;

// Solo para la ruta de login (T-16, apartado 9). Cuenta por IP y guarda en memoria.
export const limitarLogin = rateLimit({
  windowMs: QUINCE_MINUTOS_MS,
  limit: INTENTOS_FALLIDOS,
  // Solo cuentan los 401: ni los aciertos ni los fallos del servidor gastan intentos.
  skipSuccessfulRequests: true,
  requestWasSuccessful: (req, res) => res.statusCode !== 401,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  handler: (req, res, next) => next(new DemasiadasPeticiones()),
});
