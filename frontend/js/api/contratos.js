import { api } from './cliente.js';

// Solicitudes de renting.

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
