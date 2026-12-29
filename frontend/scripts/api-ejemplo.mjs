// API de ejemplo para trabajar en el marketplace sin MongoDB ni Docker.
// Responde como la T-09 con vehículos INVENTADOS. Se borra cuando la API real tenga
// estas rutas (ALV-03, #130). Uso: npm run api:ejemplo, con el backend parado.
import { createServer } from 'node:http';

const PUERTO = 3000;
const WEB = 'http://localhost:8000';

const foto = (nombre, orden = 0) => ({ url: `assets/img/${nombre}.jpg`, orden, portada: orden === 0 });

// Los tres últimos solo llevan los campos de la T-11; el resto añade opcionales de la T-12.
const vehiculos = [
  {
    id: 'ejemplo-1', marca: 'BMW', modelo: 'X1', version: 'sDrive18d', anio: 2025,
    descripcion: 'SUV compacto para uso diario y viajes. Texto de ejemplo.',
    precioMensual: 449, duracionRenting: 36, disponibilidad: 'disponible',
    combustible: 'diesel', transmision: 'automatico', potencia: 150, numeroPlazas: 5, kilometraje: 12000,
    imagenes: [
      foto('vehiculo/bmw-x1-principal'), foto('vehiculo/bmw-x1-parrilla', 1),
      foto('vehiculo/bmw-x1-trasera', 2), foto('vehiculo/bmw-x1-interior', 3),
    ],
  },
  {
    id: 'ejemplo-2', marca: 'Audi', modelo: 'A4 Avant', anio: 2024, descripcion: 'Familiar. Texto de ejemplo.',
    precioMensual: 520, duracionRenting: 48, disponibilidad: 'disponible',
    combustible: 'gasolina', transmision: 'automatico', potencia: 204, numeroPlazas: 5,
    imagenes: [foto('marketplace/audi-a4-avant')],
  },
  {
    id: 'ejemplo-3', marca: 'Tesla', modelo: 'Model Y', anio: 2025, descripcion: 'Eléctrico. Texto de ejemplo.',
    precioMensual: 599.5, duracionRenting: 36, disponibilidad: 'ocupado',
    combustible: 'electrico', transmision: 'automatico', numeroPlazas: 5,
    imagenes: [foto('marketplace/tesla-model-y')],
  },
  {
    id: 'ejemplo-4', marca: 'Renault', modelo: 'Austral', anio: 2023, descripcion: 'Híbrido. Texto de ejemplo.',
    precioMensual: 389, duracionRenting: 24, disponibilidad: 'disponible',
    combustible: 'hibrido', transmision: 'automatico', potencia: 200, numeroPlazas: 5, kilometraje: 28500,
    imagenes: [foto('marketplace/renault-austral')],
  },
  {
    id: 'ejemplo-5', marca: 'Mercedes-Benz', modelo: 'Vito Tourer', anio: 2024,
    descripcion: 'Furgoneta de pasajeros. Texto de ejemplo.',
    precioMensual: 1450, duracionRenting: 60, disponibilidad: 'disponible',
    imagenes: [foto('marketplace/mercedes-vito-tourer')],
  },
  {
    id: 'ejemplo-6', marca: 'Peugeot', modelo: '3008', anio: 2022, descripcion: 'SUV. Texto de ejemplo.',
    precioMensual: 310, duracionRenting: 24, disponibilidad: 'ocupado',
    imagenes: [foto('marketplace/peugeot-3008')],
  },
  {
    id: 'ejemplo-7', marca: 'BMW', modelo: 'Serie 1', anio: 2021, descripcion: 'Sin fotos. Texto de ejemplo.',
    precioMensual: 295, duracionRenting: 12, disponibilidad: 'disponible',
  },
];

function filtrar(consulta) {
  const min = Number(consulta.get('precioMin') ?? 0);
  const max = Number(consulta.get('precioMax') ?? Infinity);
  const disponibilidad = consulta.get('disponibilidad');
  const duracion = consulta.get('duracionRenting');

  return vehiculos.filter(
    (v) =>
      v.precioMensual >= min &&
      v.precioMensual <= max &&
      (!disponibilidad || v.disponibilidad === disponibilidad) &&
      (!duracion || v.duracionRenting === Number(duracion)),
  );
}

createServer((peticion, respuesta) => {
  const { pathname, searchParams } = new URL(peticion.url, `http://localhost:${PUERTO}`);
  const responder = (estado, cuerpo) => {
    respuesta.writeHead(estado, {
      'Content-Type': 'application/json; charset=utf-8',
      'Access-Control-Allow-Origin': WEB,
      'Access-Control-Allow-Credentials': 'true',
    });
    respuesta.end(JSON.stringify(cuerpo));
  };
  const noEncontrado = () =>
    responder(404, {
      success: false,
      error: { code: 'NOT_FOUND', message: 'No se ha encontrado lo que buscas.', details: [] },
    });

  if (peticion.method === 'GET' && pathname === '/api/v1/vehicles') {
    responder(200, { success: true, data: filtrar(searchParams) });
    return;
  }

  const id = pathname.match(/^\/api\/v1\/vehicles\/([^/]+)$/)?.[1];
  const vehiculo = vehiculos.find((v) => v.id === id);
  if (peticion.method === 'GET' && vehiculo) responder(200, { success: true, data: vehiculo });
  else noEncontrado();
}).listen(PUERTO, () => {
  console.log(`API de EJEMPLO (datos inventados) en http://localhost:${PUERTO}/api/v1/vehicles`);
});
