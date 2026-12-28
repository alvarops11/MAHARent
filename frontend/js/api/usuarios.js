import { api } from './cliente.js';

export function obtenerPerfil() {
  return api.get('/users/me');
}

export function actualizarPerfil(cambios) {
  return api.patch('/users/me', cambios);
}

export function obtenerEmpresa() {
  return api.get('/companies/me');
}

export function actualizarEmpresa(cambios) {
  return api.patch('/companies/me', cambios);
}
