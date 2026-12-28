import { api } from './cliente.js';

export function registrarCliente(datos) {
  return api.post('/auth/register/client', datos);
}

export function registrarEmpresa(datos) {
  return api.post('/auth/register/company', datos);
}

export function iniciarSesion(credenciales) {
  return api.post('/auth/login', credenciales);
}

// Pide un token de acceso nuevo cuando el de 15 minutos ha caducado (T-14, apartado 5.2).
export function renovarSesion() {
  return api.post('/auth/refresh');
}

export function cerrarSesion() {
  return api.post('/auth/logout');
}
