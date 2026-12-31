import { api } from './cliente.js';

// ENCAJE CON LA API (ALV-04, #131). Rutas de la T-09 que ya usa la web; sus campos son los de la
// T-11 (#108). Qué datos espera cada página está en panel/src/app/solicitudes/solicitudes.ts,
// contratos/contratos.ts (empresa) y cuenta/cuenta.ts (cliente).

// Solicitudes de renting.

// datos: { vehiculoId, fechaInicioDeseada, duracionMeses }, con la fecha como «2027-02-01». El precio
// no se envía: la API lo copia del vehículo (T-11), para que el cliente no pueda cambiarlo.
// 409 si el vehículo ya no está disponible.
export function crearSolicitud(datos) {
  return api.post('/renting-requests', datos);
}

export function listarSolicitudesCliente() {
  return api.get('/users/me/renting-requests');
}

export function listarSolicitudesEmpresa() {
  return api.get('/companies/me/renting-requests');
}

export function resolverSolicitud(solicitudId, cambios) {
  return api.patch(
    `/companies/me/renting-requests/${encodeURIComponent(solicitudId)}/status`,
    cambios,
  );
}

// Contratos.

export function crearContrato(datos) {
  return api.post('/renting-contracts', datos);
}

export function listarContratosCliente() {
  return api.get('/users/me/renting-contracts');
}

export function listarContratosEmpresa() {
  return api.get('/companies/me/renting-contracts');
}

export function obtenerContrato(contratoId) {
  return api.get(`/renting-contracts/${encodeURIComponent(contratoId)}`);
}
