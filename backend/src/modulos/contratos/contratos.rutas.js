import { Router } from 'express';

export const rutasContratos = Router();

// AQUÍ VA LA ALV-04 (#131): solicitudes y contratos de renting (T-09, apartados 8.6 y 8.7).
//
// La web ya llama a estas rutas desde frontend/js/api/contratos.js (MAN-04). Las usa el panel de
// empresa: panel/src/app/solicitudes/ y panel/src/app/contratos/ (MAN-07, #140).
//
// SOLICITUDES
// GET   /companies/me/renting-requests             Las que recibe la empresa.
// PATCH /companies/me/renting-requests/:id/status  { estado: 'aceptada' | 'rechazada' }
//   Se envía: id, estado, creadoEn, fechaInicioDeseada, duracionMeses, precioMensual,
//   cliente { nombre, apellidos, email } y vehiculo { matricula, marca, modelo, anio }.
//   Estados (T-11): 'pendiente', 'aceptada', 'rechazada' y 'cancelada'. Con otro, como 'aprobada',
//   la página falla.
//   Si ya no está pendiente, 409: el panel lo explica y vuelve a pedir la lista.
//
// CONTRATOS
// GET  /companies/me/renting-contracts             Los de la empresa.
// POST /renting-contracts                          { solicitudId }. Responde 201 con el contrato.
//   Se envía: id, solicitudId, estado, fechaInicio, duracionMeses, precioMensual, fechaCierre,
//   diasTranscurridos, fechaFinPrevista, cliente y vehiculo, con los mismos campos de arriba.
//   Estados (T-11): 'activo', 'finalizado' y 'cancelado'.
//   Las condiciones se copian de la solicitud, también el precio (#108), y el vehículo pasa a
//   'ocupado' en la misma transacción. Si la solicitud no está aceptada, ya tiene contrato o el
//   vehículo está ocupado, 409.
//
// CLIENTE (T-09). Las dos listas son para «Mi cuenta»: panel/src/app/cuenta/ (MAN-07, #140):
// GET  /users/me/renting-requests   Campos de la T-11, empresa { nombreComercial } y
//                                   vehiculo { marca, modelo, anio }.
// GET  /users/me/renting-contracts  Campos de la T-11, empresa { nombreComercial },
//                                   diasTranscurridos y fechaFinPrevista.
// POST /renting-requests            { vehiculoId, fechaInicioDeseada, duracionMeses }. Responde 201.
//   La envía «Solicitar renting», en la ficha: frontend/js/paginas/vehiculo.js. La empresa y el precio
//   los pone la API, copiados del vehículo (T-11). Si ya no está disponible, 409.
// GET  /renting-contracts/:id       Un contrato (cliente o empresa). Ninguna página la usa.
//
// YA DECIDIDO:
// - Los nombres de los estados son los de la T-11 (#108), aunque la #126 proponga otros.
// - El cliente puede cancelar su solicitud mientras esté pendiente; después, 409 (T-01 y T-10).
//   Falta añadir la ruta a la T-09.
// - En la solicitud, el cliente indica fechaInicioDeseada y duracionMeses (T-10 y T-11). El precio es
//   el del vehículo, aunque pida otra duración.
//
// PENDIENTE DE DECIDIR EN GRUPO:
// - Si puede repetir una solicitud pendiente del mismo vehículo. La T-12 lo impedía; la T-11 no lo dice.
// - El nombre fechaFinPrevista, que no está en la T-11 (#131).
//
// El correo del cliente solo se envía si hace falta: solicitud pendiente, o aceptada y sin contrato,
// y contrato activo.
