import { api } from './cliente.js';

// Cancelaciones anticipadas de un contrato.
// ENCAJE CON LA API (ALV-05, #132). Rutas de la T-09; los campos son los de la T-11 (#108).

// datos: { motivo }, que es null si el cliente no lo escribe. 409 si el contrato no está activo o
// ya tiene una cancelación pendiente.

export function solicitarCancelacion(contratoId, datos) {
  return api.post(
    `/renting-contracts/${encodeURIComponent(contratoId)}/cancellation-requests`,
    datos,
  );
}

export function listarCancelaciones() {
  return api.get('/companies/me/cancellation-requests');
}

export function resolverCancelacion(cancelacionId, cambios) {
  return api.patch(
    `/companies/me/cancellation-requests/${encodeURIComponent(cancelacionId)}/status`,
    cambios,
  );
}
