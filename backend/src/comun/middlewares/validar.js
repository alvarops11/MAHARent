import { matchedData, validationResult } from 'express-validator';

import { DatosNoValidos, TipoNoAdmitido } from '../errores/errores.js';

// Se coloca en la ruta después del esquema del módulo (T-16, apartado 4.3).
export function validar(req, res, next) {
  // req.is devuelve false si hay cuerpo y no es de estos tipos, y null si no hay cuerpo.
  if (req.is(['json', 'multipart/form-data']) === false) {
    throw new TipoNoAdmitido();
  }

  const resultado = validationResult(req);

  if (!resultado.isEmpty()) {
    const details = resultado
      .array({ onlyFirstError: true })
      .map((error) => ({ field: error.path, message: error.msg }));
    throw new DatosNoValidos(details);
  }

  // Solo los campos del esquema: el controlador usa req.datos, nunca req.body.
  req.datos = matchedData(req);
  next();
}
