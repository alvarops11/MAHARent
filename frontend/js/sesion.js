// Sesión del usuario en la web: entrar, salir y saber quién ha entrado (MAN-06, #139).

import { cerrarSesion, iniciarSesion } from './api/autenticacion.js';
import { obtenerPerfil } from './api/usuarios.js';

// JavaScript no puede leer la cookie de la sesión (T-14). Esta marca solo recuerda que se
// ha entrado, para no preguntar a la API en cada visita sin sesión. No da ningún permiso:
// quien decide siempre es la API.
const MARCA = 'maharent-sesion';

// Página de cada rol al entrar. El cliente va al marketplace, que enlaza con «Mi cuenta».
const INICIO_POR_ROL = { cliente: 'marketplace', empresa: 'panel' };

// Devuelve el perfil del usuario que ha entrado o null si no hay sesión.
export async function usuarioActual() {
  if (!localStorage.getItem(MARCA)) return null;

  try {
    return await obtenerPerfil();
  } catch (error) {
    if (error.status !== 401) throw error;
    localStorage.removeItem(MARCA);
    return null;
  }
}

export async function entrar(credenciales) {
  await iniciarSesion(credenciales);
  localStorage.setItem(MARCA, '1');
  return obtenerPerfil();
}

export async function salir() {
  await cerrarSesion();
  localStorage.removeItem(MARCA);
  window.location.assign('/'); // Con './', desde /panel se quedaría en el panel
}

// Dirección a la que ir después de entrar: la página que se había pedido o la de su rol.
export function destino(usuario) {
  const pedida = new URLSearchParams(window.location.search).get('volver');
  const url = pedida && URL.parse(pedida, window.location.href);

  // Solo páginas de esta web: login?volver=https://otra-web.com no debe sacar de aquí.
  if (url && url.origin === window.location.origin) return url.href;
  return INICIO_POR_ROL[usuario.rol] ?? './';
}

// Para las páginas privadas. Devuelve el usuario, o cambia de página y devuelve null.
export async function exigirRol(rol) {
  const usuario = await usuarioActual();
  if (usuario?.rol === rol) return usuario;

  if (usuario) {
    window.location.replace(INICIO_POR_ROL[usuario.rol] ?? './');
  } else {
    const pagina = window.location.pathname.split('/').pop() + window.location.search;
    window.location.replace(`login?volver=${encodeURIComponent(pagina)}`);
  }
  return null;
}
