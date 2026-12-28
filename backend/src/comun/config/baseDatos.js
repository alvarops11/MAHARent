import mongoose from 'mongoose';

import { entorno } from './entorno.js';

const ESPERA_MAXIMA_MS = 5000;

// Trata como texto los operadores de MongoDB que lleguen en un filtro (T-16, apartado 6).
mongoose.set('sanitizeFilter', true);

export async function conectarBaseDatos() {
  await mongoose.connect(entorno.uriMongo, {
    serverSelectionTimeoutMS: ESPERA_MAXIMA_MS,
  });
}
