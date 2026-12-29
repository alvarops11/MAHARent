// Cabecera de las páginas públicas: con la sesión iniciada, cambia «Iniciar sesión» y
// «Registrarse» por el nombre del usuario, su página y «Cerrar sesión».

import { salir, usuarioActual } from './sesion.js';

const invitado = document.querySelector('[data-cabecera-invitado]');
const conSesion = document.querySelector('[data-cabecera-usuario]');

// Si la API no responde, la cabecera se queda como la de un invitado.
const usuario = await usuarioActual().catch(() => null);

if (usuario) {
  conSesion.querySelector('[data-usuario-nombre]').textContent = usuario.nombre || usuario.email;
  conSesion.querySelector('[data-solo-empresa]').hidden = usuario.rol !== 'empresa';
  document.querySelector('[data-nav-cliente]').hidden = usuario.rol !== 'cliente';
  invitado.hidden = true;
  conSesion.hidden = false;

  const boton = conSesion.querySelector('[data-cerrar-sesion]');
  boton.addEventListener('click', async () => {
    boton.disabled = true;
    try {
      await salir();
    } catch {
      boton.disabled = false;
      boton.textContent = 'No se ha podido cerrar. Reintentar';
    }
  });
}
