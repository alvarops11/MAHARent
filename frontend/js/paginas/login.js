// Inicio de sesión: envía el formulario a la API y lleva a cada usuario a su página.

import { alEnviar } from '../formularios.js';
import { destino, entrar } from '../sesion.js';

// Se llega con ?cuenta=creada después de registrarse.
const cuentaCreada = new URLSearchParams(window.location.search).get('cuenta') === 'creada';
document.getElementById('account-created').hidden = !cuentaCreada;

alEnviar(document.getElementById('login-form'), async (datos) => {
  const usuario = await entrar(datos);
  window.location.assign(destino(usuario));
});
