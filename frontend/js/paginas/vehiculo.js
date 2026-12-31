// Ficha: pide a la API el vehículo de la dirección (vehiculo?id=…) y rellena vehiculo.html.

import { obtenerVehiculo } from '../api/vehiculos.js';
import { fotosOrdenadas, rellenar, textosVehiculo } from './vehiculo-comun.js';

const ficha = document.getElementById('vehicle-content');
const estado = document.getElementById('vehicle-status');
const mensaje = document.getElementById('vehicle-message');
const reintentar = document.getElementById('vehicle-retry');
const plantillaMiniatura = document.getElementById('gallery-thumb-template');

const vehiculoId = new URLSearchParams(window.location.search).get('id');

function mostrarEstado(texto, { conReintento = false } = {}) {
  mensaje.textContent = texto;
  reintentar.hidden = !conReintento;
}

function pintarGaleria(vehiculo, nombre) {
  const fotos = fotosOrdenadas(vehiculo);
  const contador = ficha.querySelector('.gallery__counter');
  const miniaturas = ficha.querySelector('.gallery__thumbs');

  if (fotos.length === 0) {
    contador.remove();
    miniaturas.remove();
    return;
  }

  // data-gallery-image es la foto que cambia main.js al pulsar una miniatura.
  const imagen = document.createElement('img');
  imagen.className = 'gallery__image';
  imagen.dataset.galleryImage = '';
  imagen.src = fotos[0].url;
  imagen.alt = `${nombre}, foto 1 de ${fotos.length}`;
  ficha.querySelector('.gallery__stage').prepend(imagen);
  contador.querySelector('[data-gallery-counter]').textContent = `1 / ${fotos.length} fotos`;

  // Con una sola foto no hay nada entre lo que elegir.
  if (fotos.length === 1) {
    miniaturas.remove();
    return;
  }

  miniaturas.replaceChildren(
    ...fotos.map((foto, indice) => {
      const copia = plantillaMiniatura.content.cloneNode(true);
      const boton = copia.querySelector('button');
      boton.setAttribute('aria-label', `Ver foto ${indice + 1} de ${fotos.length}`);
      boton.setAttribute('aria-pressed', String(indice === 0));
      boton.classList.toggle('gallery__thumb--active', indice === 0);
      boton.dataset.galleryAlt = `${nombre}, foto ${indice + 1} de ${fotos.length}`;
      copia.querySelector('img').src = foto.url;
      return copia;
    }),
  );
}

function pintarFicha(vehiculo) {
  const textos = textosVehiculo(vehiculo);
  rellenar(ficha, textos);
  pintarGaleria(vehiculo, textos.nombre);

  const caracteristicas = ficha.querySelector('.specs');
  if (caracteristicas.childElementCount === 0) caracteristicas.remove();

  // Un vehículo ocupado se puede consultar, pero no solicitar.
  // PENDIENTE DE DECIDIR EN GRUPO: el botón es de demostración. Para enviar la solicitud ya existe
  // crearSolicitud() (js/api/contratos.js, HU-14 y ALV-04, #131), pero falta acordar si el cliente
  // elige solo la fecha de inicio o también la duración (T-11: fechaInicioDeseada y duracionMeses).
  ficha.querySelectorAll('[data-request-cta]').forEach((boton) => {
    boton.disabled = vehiculo.disponibilidad !== 'disponible';
    boton.dataset.requestMessage = `Solicitud de demostración para el ${textos.nombre}. Todavía no se envía.`;
  });

  document.title = `${textos.nombre} en renting desde ${textos.precio}/mes | MAHARent`;
  document.getElementById('breadcrumb-current').textContent = textos.nombre;
}

async function cargar() {
  if (!vehiculoId) {
    mostrarEstado('No has elegido ningún vehículo. Vuelve al marketplace y abre una ficha.');
    return;
  }

  mostrarEstado('Cargando vehículo…');

  try {
    pintarFicha(await obtenerVehiculo(vehiculoId));
    estado.hidden = true;
    ficha.hidden = false;
  } catch (error) {
    if (error.status === 404) {
      mostrarEstado('Este vehículo no existe o ya no está publicado.');
    } else {
      mostrarEstado(error.message, { conReintento: true });
    }
  }
}

reintentar.addEventListener('click', cargar);
cargar();
