import express from 'express';

import { manejadorErrores } from './comun/middlewares/manejadorErrores.js';
import { rutaNoEncontrada } from './comun/middlewares/rutaNoEncontrada.js';
import { rutasAutenticacion } from './modulos/autenticacion/autenticacion.rutas.js';
import { rutasContratos } from './modulos/contratos/contratos.rutas.js';
import { rutasMarketplace } from './modulos/marketplace/marketplace.rutas.js';
import { rutasRenting } from './modulos/renting/renting.rutas.js';
import { rutasUsuariosEmpresas } from './modulos/usuarios-empresas/usuarios-empresas.rutas.js';
import { rutasVehiculos } from './modulos/vehiculos/vehiculos.rutas.js';

const PREFIJO_API = '/api/v1';

// Construye la aplicación, pero no la arranca: de eso se encarga servidor.js.
export const app = express();

// Convierte el cuerpo JSON de las peticiones en un objeto (req.body).
app.use(express.json());

// Cada módulo define sus rutas a partir del prefijo; por ejemplo, '/vehicles'.
app.use(PREFIJO_API, [
  rutasAutenticacion,
  rutasUsuariosEmpresas,
  rutasVehiculos,
  rutasMarketplace,
  rutasContratos,
  rutasRenting,
]);

// Siempre al final y en este orden: primero la ruta inexistente y después los errores.
app.use(rutaNoEncontrada);
app.use(manejadorErrores);
