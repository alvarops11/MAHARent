// Ficha: pide a la API el vehículo de la dirección (vehiculo?id=…), rellena vehiculo.html y envía
// la solicitud de renting (HU-14).

import { crearSolicitud } from '../api/contratos.js';
import { obtenerVehiculo } from '../api/vehiculos.js';
import { alEnviar } from '../formularios.js';
import { usuarioActual } from '../sesion.js';
import { fotosOrdenadas, rellenar, textosVehiculo } from './vehiculo-comun.js';

const ficha = document.getElementById('vehicle-content');
const estado = document.getElementById('vehicle-status');
const mensaje = document.getElementById('vehicle-message');
const reintentar = document.getElementById('vehicle-retry');
const plantillaMiniatura = document.getElementById('gallery-thumb-template');

// Ventana «Solicitar renting».
const ventana = document.getElementById('request-dialog');
const formulario = document.getElementById('request-form');
const resultado = document.getElementById('request-result');

const PLAZOS = [12, 24, 36, 48, 60];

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

// El cliente elige la duración (T-10). Se ofrecen los plazos del filtro del marketplace y el del
// anuncio, que sale elegido. La cuota no cambia: la T-11 copia el precio del vehículo.
function pintarDuraciones(anunciada) {
  const plazos = [...new Set([...PLAZOS, anunciada])].sort((a, b) => a - b);
  formulario.elements.duracionMeses.replaceChildren(
    ...plazos.map((meses) => new Option(`${meses} meses`, meses, meses === anunciada, meses === anunciada)),
  );
}

function pintarFicha(vehiculo) {
  const textos = textosVehiculo(vehiculo);
  rellenar(ficha, textos);
  pintarGaleria(vehiculo, textos.nombre);

  const caracteristicas = ficha.querySelector('.specs');
  if (caracteristicas.childElementCount === 0) caracteristicas.remove();

  // Un vehículo ocupado se puede consultar, pero no solicitar.
  ficha.querySelectorAll('[data-request-cta]').forEach((boton) => {
    boton.disabled = vehiculo.disponibilidad !== 'disponible';
  });

  document.getElementById('request-summary').textContent =
    `Vas a pedir el ${textos.nombre} por ${textos.precio}/mes. La empresa revisará tu solicitud antes de crear el contrato.`;
  pintarDuraciones(vehiculo.duracionRenting);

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

// --- Solicitud de renting ---

// Cambia el formulario por un mensaje: solicitud enviada, o por qué no se puede pedir.
function mostrarResultado(titulo, texto, { conEnlace = false } = {}) {
  document.getElementById('request-result-title').textContent = titulo;
  document.getElementById('request-result-text').textContent = texto;
  document.getElementById('request-result-link').hidden = !conEnlace;
  ventana.setAttribute('aria-labelledby', 'request-result-title');
  formulario.hidden = true;
  resultado.hidden = false;
}

function irAlLogin() {
  // Después de entrar, el login devuelve a esta ficha.
  window.location.assign(`login?volver=${encodeURIComponent(`vehiculo${window.location.search}`)}`);
}

async function abrirSolicitud() {
  let usuario;
  try {
    usuario = await usuarioActual();
  } catch (error) {
    mostrarResultado('No se puede solicitar ahora', error.message);
    ventana.showModal();
    return;
  }

  if (!usuario) {
    irAlLogin();
    return;
  }

  if (usuario.rol === 'cliente') {
    // toLocaleDateString con «sv-SE» da la fecha local como «2027-02-01», que es lo que pide min.
    formulario.elements.fechaInicioDeseada.min = new Date().toLocaleDateString('sv-SE');
    ventana.setAttribute('aria-labelledby', 'request-dialog-title');
    formulario.hidden = false;
    resultado.hidden = true;
  } else {
    mostrarResultado('Solo para clientes', 'Has entrado con una cuenta de empresa. Para solicitar un renting, entra con una cuenta de cliente.');
  }
  ventana.showModal();
}

ficha.querySelectorAll('[data-request-cta]').forEach((boton) => {
  boton.addEventListener('click', abrirSolicitud);
});
ventana.querySelectorAll('[data-request-close]').forEach((boton) => {
  boton.addEventListener('click', () => ventana.close());
});

alEnviar(formulario, async ({ fechaInicioDeseada, duracionMeses }) => {
  try {
    await crearSolicitud({ vehiculoId, fechaInicioDeseada, duracionMeses: Number(duracionMeses) });
  } catch (error) {
    // La sesión ha caducado con la ventana abierta.
    if (error.status === 401) irAlLogin();
    throw error;
  }
  mostrarResultado(
    'Solicitud enviada',
    'La empresa la ha recibido. Puedes seguir su estado en «Mi cuenta».',
    { conEnlace: true },
  );
  document.getElementById('request-result-title').focus();
});

reintentar.addEventListener('click', cargar);
cargar();
