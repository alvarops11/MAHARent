import mongoose from 'mongoose';

import {
  Conflicto,
  DatosNoValidos,
  ErrorApi,
  ReglaIncumplida,
  ServicioNoDisponible,
  TipoNoAdmitido,
} from '../errores/errores.js';

// Código con el que MongoDB avisa de que se repite un valor único, como el correo.
const DATO_REPETIDO = 11000;

const { MongoNetworkError, MongoServerSelectionError } = mongoose.mongo;

// Convierte los errores propios de Express y de las librerías en los nuestros (T-16, 10.2).
function traducir(err) {
  if (err?.type === 'entity.too.large' || err?.code === 'LIMIT_FILE_SIZE') {
    return new ReglaIncumplida('El fichero o los datos superan el tamaño permitido.');
  }
  if (err?.type === 'entity.parse.failed') {
    return new DatosNoValidos(undefined, 'El JSON enviado no está bien escrito.');
  }
  if (err?.type === 'charset.unsupported' || err?.type === 'encoding.unsupported') {
    return new TipoNoAdmitido();
  }
  if (err instanceof URIError) {
    return new DatosNoValidos(undefined, 'La dirección no está bien escrita.');
  }
  if (err?.code === DATO_REPETIDO) {
    return new Conflicto('Ese dato ya existe.');
  }
  if (err instanceof MongoServerSelectionError || err instanceof MongoNetworkError) {
    console.error(`MongoDB no responde: ${err.message}`);
    return new ServicioNoDisponible();
  }
  return err;
}

// Express reconoce un manejador de errores por sus cuatro parámetros: no quites next.
export function manejadorErrores(err, req, res, next) {
  // Si la respuesta ya había empezado, no se puede cambiar: la cierra Express.
  if (res.headersSent) {
    return next(err);
  }

  const error = traducir(err);

  if (error instanceof ErrorApi) {
    const { status, code, message, details } = error;
    // Si details es undefined, no aparece en el JSON.
    return res.status(status).json({ success: false, error: { code, message, details } });
  }

  // Fallo no previsto: el detalle va a la consola y nunca a quien hace la petición.
  console.error(error);
  return res.status(500).json({
    success: false,
    error: {
      code: 'INTERNAL_ERROR',
      message: 'Ha ocurrido un error. Inténtalo de nuevo más tarde.',
    },
  });
}
