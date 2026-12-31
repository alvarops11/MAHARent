import mongoose from 'mongoose';

import { entorno } from './entorno.js';

const ESPERA_MAXIMA_MS = 5000;

// Trata como texto los operadores de MongoDB que lleguen en un filtro (T-16, apartado 6).
mongoose.set('sanitizeFilter', true);

// AQUÍ SE UNEN la conexión (MAN-01, #134), las colecciones de Adrián (ADR-01, #125) y los modelos
// de Álvaro (ALV-01 a ALV-05), que van en la carpeta de cada módulo. Al crear un modelo:
// - Indica el nombre de la colección. Si no, Mongoose lo inventa y crearía otra. Son usuarios,
//   empresas, vehiculos, solicitudesRenting, contratosRenting y solicitudesCancelacion.
// - Usa timestamps: { createdAt: 'creadoEn', updatedAt: 'actualizadoEn' }, que son obligatorios.
// - Pon los valores de cada estado con enum, según la T-11: MongoDB solo comprueba que sea un texto.
//   PENDIENTE DE DECIDIR EN GRUPO: la #126 propone otros nombres. La web usa los de la T-11.
// - La web espera id, no _id.
// Las transacciones de contratos y cancelaciones necesitan un MongoDB con replica set.
export async function conectarBaseDatos() {
  await mongoose.connect(entorno.uriMongo, {
    serverSelectionTimeoutMS: ESPERA_MAXIMA_MS,
  });
}
