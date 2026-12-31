import { Router } from 'express';

export const rutasMarketplace = Router();

// AQUÍ VA LA ALV-03 (#130), parte pública (T-09, apartado 8.3). No necesita sesión.
//
// La web ya llama a estas rutas desde frontend/js/api/vehiculos.js (MAN-04). Pintan la respuesta
// marketplace.js, vehiculo.js y vehiculo-comun.js, en frontend/js/paginas/ (MAN-05, #138).
//
// GET /vehicles      Lista de los vehículos publicados. Filtros opcionales, que se combinan:
//                    precioMin, precioMax, disponibilidad y duracionRenting. Sin resultados, [].
// GET /vehicles/:id  Un vehículo. Si no existe o no está publicado, 404.
//
// Se envía: id, marca, modelo, anio, descripcion, precioMensual, duracionRenting, disponibilidad e
// imagenes, una lista de { url, orden }. Son datos públicos: sin matricula ni empresaId.
// Si llegan version, combustible, transmision, potencia, numeroPlazas o kilometraje (T-12), también
// se enseñan; si no, la página quita su hueco.
//
// PENDIENTE DE DECIDIR EN GRUPO: si se envían también los vehículos ocupados. La T-09 habla de
// publicados y disponibles; la web enseña los ocupados como «No disponible» y tiene un filtro.
//
// La marca, el modelo y el orden los resuelve el navegador.
