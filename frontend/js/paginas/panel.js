// Panel de empresa: solo lo ve una empresa con la sesión iniciada. Los datos de la flota
// siguen siendo de demostración hasta la MAN-07 (#140).

import { obtenerEmpresa } from '../api/usuarios.js';
import { exigirRol, salir } from '../sesion.js';

const contenido = document.querySelector('[data-dashboard]');
const aviso = document.getElementById('panel-aviso');

try {
  const usuario = await exigirRol('empresa');

  if (usuario) {
    const empresa = await obtenerEmpresa();
    document.querySelectorAll('[data-empresa-nombre]').forEach((elemento) => {
      elemento.textContent = empresa.nombreComercial;
    });
    document.querySelectorAll('[data-usuario-email]').forEach((elemento) => {
      elemento.textContent = usuario.email;
    });
    aviso.hidden = true;
    contenido.hidden = false;
  }
} catch (error) {
  aviso.textContent = error.message;
}

contenido.querySelector('[data-cerrar-sesion]').addEventListener('click', () => {
  salir().catch((error) => {
    aviso.textContent = error.message;
    aviso.hidden = false;
  });
});
