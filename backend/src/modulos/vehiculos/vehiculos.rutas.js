import { Router } from 'express';

export const rutasVehiculos = Router();

// AQUÍ VA LA ALV-03 (#130), parte de la flota (T-09, apartados 8.4 y 8.5).
//
// La web ya llama a estas rutas desde frontend/js/api/vehiculos.js (MAN-04). Las usa «Mis vehículos»
// del panel de empresa: panel/src/app/flota/ (MAN-07, #140).
//
// GET    /companies/me/vehicles                  Todos los de la empresa, publicados o no.
// POST   /companies/me/vehicles                  201. Empieza con estadoPublicacion 'borrador'.
// PUT    /companies/me/vehicles/:id              Responde con el vehículo guardado, como el POST.
// POST   /companies/me/vehicles/:id/publication  Pasa a 'publicado'. No recibe nada.
// DELETE /companies/me/vehicles/:id/publication  Pasa a 'retirado'. No borra el vehículo.
//
// Se recibe: marca, modelo, matricula, anio, precioMensual, duracionRenting, disponibilidad y
// descripcion. El PUT no trae los demás campos, como las fotos: hay que conservarlos.
// Se envía: id, esos ocho campos, estadoPublicacion e imagenes, una lista de { url, orden }.
//
// Valores que entiende el panel (T-11): disponibilidad 'disponible' u 'ocupado'; estadoPublicacion
// 'borrador', 'publicado', 'retirado' o 'archivado'. Con otro valor, la página falla.
// PENDIENTE DE DECIDIR EN GRUPO: la #126 propone otros nombres, como 'alquilado' o 'pausado'.
// Si la matrícula ya existe, 409. Si un campo no es válido, new DatosNoValidos([{ field, message }]):
// el formulario enseña cada mensaje debajo de su campo.
//
// Fotos: url la construye la API a partir de la clave de MinIO. En desarrollo la web está en otro
// puerto y Helmet (app.js) no le deja cargarlas: la ruta que las sirva necesita la cabecera
// Cross-Origin-Resource-Policy: cross-origin.
