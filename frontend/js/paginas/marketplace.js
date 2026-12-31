// Marketplace: pide los vehículos a la API, los filtra y los pinta en marketplace.html.

import { listarVehiculos } from '../api/vehiculos.js';
import { fotosOrdenadas, rellenar, textosVehiculo } from './vehiculo-comun.js';

const buscador = document.getElementById('search-form');
const filtros = document.getElementById('filters-form');
const orden = document.getElementById('sort-select');
const lista = document.getElementById('vehicle-list');
const contador = document.getElementById('results-count');
const mensaje = document.getElementById('results-message');
const reintentar = document.getElementById('results-retry');
const grupoMarcas = document.getElementById('filter-brands');
const plantillaTarjeta = document.getElementById('vehicle-card-template');
const plantillaMarca = document.getElementById('brand-option-template');

// Última respuesta de la API. Marca, modelo, búsqueda y orden se aplican sobre ella
// sin volver a pedirla.
let vehiculos = [];
let ultimaPeticion = 0;

// --- Filtros ---

// Filtros de la T-09. Con el precio al máximo no se envía límite. El de disponibilidad no hace falta:
// el catálogo solo lleva vehículos disponibles (RF-06).
function filtrosApi() {
  const { cuota, duracion } = filtros.elements;
  return {
    precioMax: cuota.value === cuota.max ? '' : cuota.value,
    duracionRenting: duracion.value,
  };
}

// Para comparar sin distinguir mayúsculas ni tildes: «Híbrido» → «hibrido».
function normalizar(texto) {
  return String(texto ?? '').normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim();
}

function marcasElegidas() {
  return new Set(new FormData(filtros).getAll('marca'));
}

function filtrarEnNavegador() {
  const marcas = marcasElegidas();
  const modelo = normalizar(filtros.elements.modelo.value);
  const palabras = normalizar(buscador.elements.q.value).split(/\s+/);

  return vehiculos.filter((vehiculo) => {
    const nombre = normalizar(textosVehiculo(vehiculo).nombre);
    return (
      (marcas.size === 0 || marcas.has(vehiculo.marca)) &&
      normalizar(`${vehiculo.modelo} ${vehiculo.version ?? ''}`).includes(modelo) &&
      palabras.every((palabra) => nombre.includes(palabra))
    );
  });
}

function ordenar(listado) {
  const criterios = {
    'precio-asc': (a, b) => a.precioMensual - b.precioMensual,
    'precio-desc': (a, b) => b.precioMensual - a.precioMensual,
    'anio-desc': (a, b) => (b.anio ?? 0) - (a.anio ?? 0),
  };
  const criterio = criterios[orden.value];
  return criterio ? listado.toSorted(criterio) : listado;
}

// Las marcas salen de los vehículos recibidos. Las que ya estaban marcadas se conservan
// aunque ahora no tengan vehículos; si no, el filtro cambiaría solo.
function pintarMarcas() {
  const elegidas = marcasElegidas();
  const totales = new Map([...elegidas].map((marca) => [marca, 0]));
  vehiculos.forEach(({ marca }) => totales.set(marca, (totales.get(marca) ?? 0) + 1));

  const opciones = [...totales]
    .sort(([a], [b]) => a.localeCompare(b, 'es'))
    .map(([marca, total]) => {
      const opcion = plantillaMarca.content.cloneNode(true);
      const casilla = opcion.querySelector('input');
      casilla.value = marca;
      casilla.checked = elegidas.has(marca);
      rellenar(opcion, { marca: `${marca} (${total})` });
      return opcion;
    });

  grupoMarcas.querySelector('ul').replaceChildren(...opciones);
  grupoMarcas.hidden = opciones.length === 0;
}

// --- Resultados ---

function crearTarjeta(vehiculo, indice) {
  const tarjeta = plantillaTarjeta.content.cloneNode(true);
  const textos = textosVehiculo(vehiculo);
  rellenar(tarjeta, textos);

  // Un <dl> sin ningún dato no debe quedar como una caja vacía.
  const caracteristicas = tarjeta.querySelector('.vehicle-card__features');
  if (caracteristicas.childElementCount === 0) caracteristicas.remove();

  const [portada] = fotosOrdenadas(vehiculo);
  const imagen = tarjeta.querySelector('.vehicle-card__image');
  if (portada) {
    imagen.src = portada.url;
    imagen.alt = textos.nombre;
  } else {
    imagen.remove();
  }

  tarjeta
    .querySelector('[data-favorite]')
    .setAttribute('aria-label', `Guardar ${textos.nombre} en favoritos`);

  // El enlace se describe con el precio y la duración de su propia tarjeta.
  const precio = tarjeta.querySelector('.vehicle-card__price');
  const condiciones = tarjeta.querySelector('.vehicle-card__terms');
  precio.id = `vehiculo-${indice}-precio`;
  condiciones.id = `vehiculo-${indice}-condiciones`;
  const enlace = tarjeta.querySelector('.vehicle-card__cta');
  enlace.href = `vehiculo?id=${encodeURIComponent(vehiculo.id)}`;
  enlace.setAttribute('aria-describedby', `${precio.id} ${condiciones.id}`);

  // Si está elegida la vista en lista, la tarjeta nueva también la usa.
  tarjeta
    .querySelector('.vehicle-card')
    .classList.toggle('vehicle-card--list', lista.classList.contains('results__list--list'));

  return tarjeta;
}

function mostrarMensaje(texto, { conReintento = false } = {}) {
  mensaje.textContent = texto;
  mensaje.hidden = texto === '';
  reintentar.hidden = !conReintento;
}

function pintarResultados() {
  const visibles = ordenar(filtrarEnNavegador());
  lista.replaceChildren(...visibles.map(crearTarjeta));
  contador.textContent = visibles.length === 1 ? '1 vehículo' : `${visibles.length} vehículos`;
  mostrarMensaje(
    visibles.length === 0 ? 'Ningún vehículo coincide con la búsqueda. Prueba a quitar algún filtro.' : '',
  );
}

async function cargar() {
  // Si se cambian los filtros muy rápido, solo cuenta la respuesta de la última petición.
  ultimaPeticion += 1;
  const peticion = ultimaPeticion;
  lista.setAttribute('aria-busy', 'true');
  contador.textContent = 'Cargando vehículos…';
  reintentar.hidden = true;

  try {
    const respuesta = await listarVehiculos(filtrosApi());
    if (peticion !== ultimaPeticion) return;
    vehiculos = respuesta;
    pintarMarcas();
    pintarResultados();
  } catch (error) {
    if (peticion !== ultimaPeticion) return;
    vehiculos = [];
    lista.replaceChildren();
    contador.textContent = 'No se han podido cargar los vehículos';
    mostrarMensaje(error.message, { conReintento: true });
  }

  lista.removeAttribute('aria-busy');
}

// --- Eventos ---

buscador.addEventListener('submit', (evento) => {
  evento.preventDefault();
  pintarResultados();
  document.getElementById('resultados').focus();
});

// Los filtros de la API piden datos nuevos; marca y modelo usan los que ya hay.
filtros.addEventListener('change', (evento) => {
  if (evento.target.name === 'marca') pintarResultados();
  else if (evento.target.name !== 'modelo') cargar();
});
filtros.elements.modelo.addEventListener('input', pintarResultados);
filtros.addEventListener('submit', (evento) => evento.preventDefault());

// El evento reset llega antes de que el navegador vacíe los campos: se espera a que termine.
filtros.addEventListener('reset', () => {
  setTimeout(() => {
    buscador.reset();
    grupoMarcas.querySelectorAll('input').forEach((casilla) => {
      casilla.checked = false;
    });
    cargar();
  });
});

orden.addEventListener('change', pintarResultados);
reintentar.addEventListener('click', cargar);

// Permite llegar con una búsqueda hecha: marketplace?q=bmw
buscador.elements.q.value = new URLSearchParams(window.location.search).get('q') ?? '';
cargar();
