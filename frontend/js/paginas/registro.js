// Registro: crea una cuenta de cliente o de empresa y lleva al inicio de sesión.

import { registrarCliente, registrarEmpresa } from '../api/autenticacion.js';
import { alEnviar } from '../formularios.js';

const formulario = document.getElementById('register-form');
const grupos = formulario.querySelectorAll('[data-tipo]');

// Un grupo desactivado (disabled) no se valida ni se envía.
function mostrarGrupo() {
  const tipo = formulario.elements.tipo.value;
  grupos.forEach((grupo) => {
    grupo.hidden = grupo.dataset.tipo !== tipo;
    grupo.disabled = grupo.hidden;
  });
}

formulario.querySelectorAll('[name="tipo"]').forEach((opcion) => {
  opcion.addEventListener('change', mostrarGrupo);
});
// Al volver atrás, el navegador puede recordar la opción «Empresa».
mostrarGrupo();

alEnviar(formulario, async ({ tipo, ...datos }) => {
  // Los campos opcionales vacíos no se envían.
  const rellenos = Object.fromEntries(Object.entries(datos).filter(([, valor]) => valor !== ''));

  // El rol no se envía: lo decide la API según la ruta (T-14, apartado 4.1).
  await (tipo === 'empresa' ? registrarEmpresa(rellenos) : registrarCliente(rellenos));
  window.location.assign('login?cuenta=creada');
});
