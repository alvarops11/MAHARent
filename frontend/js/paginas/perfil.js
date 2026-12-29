// Perfil del cliente (mi-perfil) y de la empresa (perfil-empresa): enseña los datos y guarda
// los que cambian. Las dos páginas funcionan igual; data-perfil dice cuál es.

import { actualizarEmpresa, actualizarPerfil, obtenerEmpresa } from '../api/usuarios.js';
import { alEnviar } from '../formularios.js';
import { exigirRol } from '../sesion.js';

const formulario = document.getElementById('profile-form');
const esEmpresa = formulario.dataset.perfil === 'empresa';
const aviso = document.getElementById('perfil-aviso');
const guardado = document.getElementById('perfil-guardado');
const enlaceLogin = document.getElementById('perfil-login');

// Lo último que ha confirmado la API, para enviar solo lo que cambie.
let datosGuardados = {};

function pintar(datos) {
  datosGuardados = datos;
  // Los campos que se pueden cambiar tienen name; el correo y el CIF no, y por eso no se envían.
  formulario.querySelectorAll('input[name]').forEach((campo) => {
    campo.value = datos[campo.name] ?? '';
  });
}

try {
  const usuario = await exigirRol(formulario.dataset.perfil);

  if (usuario) {
    const datos = esEmpresa ? await obtenerEmpresa() : usuario;
    pintar(datos);
    // El correo es siempre el del usuario: la empresa no tiene uno propio (T-11).
    formulario.querySelectorAll('[data-dato]').forEach((campo) => {
      campo.value = { cif: datos.cif, email: usuario.email }[campo.dataset.dato];
    });
    aviso.hidden = true;
    document.getElementById('perfil').hidden = false;
  }
} catch (error) {
  aviso.textContent = error.message;
}

// Al volver a guardar se quitan los avisos anteriores. Con capture se hace antes de validar.
formulario.addEventListener(
  'submit',
  () => {
    guardado.hidden = true;
    enlaceLogin.hidden = true;
  },
  { capture: true },
);

alEnviar(formulario, async (datos) => {
  const cambios = Object.fromEntries(
    Object.entries(datos)
      .map(([campo, valor]) => [campo, valor.trim()])
      .filter(([campo, valor]) => valor !== (datosGuardados[campo] ?? ''))
      // null borra un dato opcional.
      .map(([campo, valor]) => [campo, valor || null]),
  );

  if (Object.keys(cambios).length > 0) {
    try {
      pintar(await (esEmpresa ? actualizarEmpresa(cambios) : actualizarPerfil(cambios)));
    } catch (error) {
      // Sesión caducada: no se cambia de página, para no perder lo escrito (T-16).
      enlaceLogin.hidden = error.status !== 401;
      throw error;
    }
  }
  // La cabecera también enseña el nombre del cliente.
  if (!esEmpresa) document.querySelector('[data-usuario-nombre]').textContent = datosGuardados.nombre;
  guardado.hidden = false;
});
