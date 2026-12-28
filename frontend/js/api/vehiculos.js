import { api } from './cliente.js';

const FLOTA = '/companies/me/vehicles';

// Marketplace: vehículos publicados, que puede ver cualquiera.

// filtros: precioMin, precioMax, disponibilidad y duracionRenting. Los vacíos no se envían.
export function listarVehiculos(filtros = {}) {
  const conValor = Object.entries(filtros).filter(([, valor]) => valor != null && valor !== '');
  const consulta = new URLSearchParams(conValor).toString();
  return api.get(consulta ? `/vehicles?${consulta}` : '/vehicles');
}

export function obtenerVehiculo(vehiculoId) {
  return api.get(`/vehicles/${encodeURIComponent(vehiculoId)}`);
}

// Flota: vehículos de la empresa que ha iniciado sesión.

export function listarFlota() {
  return api.get(FLOTA);
}

export function obtenerVehiculoFlota(vehiculoId) {
  return api.get(`${FLOTA}/${encodeURIComponent(vehiculoId)}`);
}

export function crearVehiculo(datos) {
  return api.post(FLOTA, datos);
}

export function actualizarVehiculo(vehiculoId, datos) {
  return api.put(`${FLOTA}/${encodeURIComponent(vehiculoId)}`, datos);
}

export function cambiarDisponibilidad(vehiculoId, cambios) {
  return api.patch(`${FLOTA}/${encodeURIComponent(vehiculoId)}/availability`, cambios);
}

export function publicarVehiculo(vehiculoId, datos) {
  return api.post(`${FLOTA}/${encodeURIComponent(vehiculoId)}/publication`, datos);
}

export function retirarPublicacion(vehiculoId) {
  return api.delete(`${FLOTA}/${encodeURIComponent(vehiculoId)}/publication`);
}
