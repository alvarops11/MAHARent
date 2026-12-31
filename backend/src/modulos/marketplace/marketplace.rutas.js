import { Router } from 'express';

export const rutasMarketplace = Router();

// AQUÍ VA LA ALV-03 (#130), parte pública (T-09, apartado 8.3). No necesita sesión.
//
// La web ya llama a estas rutas desde frontend/js/api/vehiculos.js (MAN-04). Pintan la respuesta
// marketplace.js, vehiculo.js y vehiculo-comun.js, en frontend/js/paginas/ (MAN-05, #138).
//
// GET /vehicles      Los vehículos publicados y disponibles. Filtros opcionales, que se combinan:
//                    precioMin, precioMax, disponibilidad y duracionRenting. Sin resultados, [].
// GET /vehicles/:id  Un vehículo. Si no existe o no está publicado, 404.
//
// Se envía: id, marca, modelo, anio, descripcion, precioMensual, duracionRenting, disponibilidad e
// imagenes, una lista de { url, orden }. Son datos públicos: sin matricula ni empresaId.
// Si llegan version, combustible, transmision, potencia, numeroPlazas o kilometraje (T-12), también
// se enseñan; si no, la página quita su hueco.
//
// Los vehículos ocupados no van en la lista (RF-06, T-10 y T-11), pero su ficha sí se puede abrir: la
// web enseña «No disponible» y no deja solicitarlos.
//
// La marca, el modelo y el orden los resuelve el navegador.
