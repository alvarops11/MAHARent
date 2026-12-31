import { Router } from 'express';

export const rutasRenting = Router();

// AQUÍ VA LA ALV-05 (#132): cancelaciones anticipadas (T-09, apartado 8.8).
//
// La web ya llama a estas rutas desde frontend/js/api/renting.js (MAN-04). Las usa «Cancelaciones»
// del panel de empresa: panel/src/app/cancelaciones/ (MAN-07, #140).
//
// GET   /companies/me/cancellation-requests             Las que recibe la empresa.
// PATCH /companies/me/cancellation-requests/:id/status  { estado: 'aceptada' | 'rechazada' }
//
// POST  /renting-contracts/:id/cancellation-requests    { motivo }, que puede ser null.
//   La pide el cliente desde «Mis rentings»: panel/src/app/cuenta/ (MAN-07, #140). Si el contrato
//   no está activo o ya tiene una cancelación pendiente, 409.
//
// Se envía: id, contratoId, estado, motivo, creadoEn y fechaResolucion. motivo y fechaResolucion
// pueden ser null. No hace falta repetir el cliente ni el vehículo: el panel los saca del contrato.
// Estados (T-11): 'pendiente', 'aceptada' y 'rechazada'. Con otro, la página falla.
//
// Al aceptar cambian tres cosas en la misma transacción: la cancelación, el contrato ('cancelado',
// con fechaCierre igual a fechaResolucion) y el vehículo ('disponible').
// Si ya no está pendiente, 409: el panel lo explica y vuelve a pedir la lista.
//
// Los estados son los de la T-11 (#108), aunque la #126 proponga otros.
// PENDIENTE DE DECIDIR EN GRUPO: cómo ve el cliente la respuesta a su cancelación. El RF-20 pide que
// pueda consultarla, pero la T-09 no tiene ruta para ello.
