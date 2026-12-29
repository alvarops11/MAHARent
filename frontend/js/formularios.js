// Envío de formularios a la API. La validación de los campos la hace main.js, que lanza
// el evento «formulario-valido» en los formularios con data-api-form.

// Muestra lo que ha respondido la API: cada error en su campo y el resumen al final.
// Los campos se llaman igual en la API y en el atributo name (T-16, apartado 3).
function mostrarError(formulario, error) {
  const estado = formulario.querySelector('[data-form-status]');
  estado.textContent = error.message;
  estado.hidden = false;

  const campos = error.details
    .map(({ field, message }) => ({ campo: formulario.elements[field], message }))
    .filter(({ campo }) => campo);

  campos.forEach(({ campo, message }) => {
    const aviso = document.getElementById(`${campo.id}-error`);
    campo.setAttribute('aria-invalid', 'true');
    if (aviso) {
      aviso.textContent = message;
      aviso.hidden = false;
    }
  });
  campos[0]?.campo.focus();
}

// accion recibe los datos del formulario. Si falla, lo escrito se conserva.
export function alEnviar(formulario, accion) {
  const boton = formulario.querySelector('[type="submit"]');
  const estado = formulario.querySelector('[data-form-status]');

  formulario.addEventListener('formulario-valido', async () => {
    // El botón se bloquea para que un doble clic no envíe dos veces.
    boton.disabled = true;
    estado.hidden = true;

    try {
      await accion(Object.fromEntries(new FormData(formulario)));
    } catch (error) {
      mostrarError(formulario, error);
    } finally {
      boton.disabled = false;
    }
  });
}
