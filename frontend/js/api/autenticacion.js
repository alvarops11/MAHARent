// La renovación del token (/auth/refresh) no está aquí: la hace sola cliente.js.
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

export function cerrarSesion() {
  return api.post('/auth/logout');
}
