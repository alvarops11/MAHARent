import { api } from './cliente.js';

// Cancelaciones anticipadas de un contrato.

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
