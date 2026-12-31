// API de ejemplo para trabajar en la web sin MongoDB ni Docker. Responde como la T-09 con
// vehículos y cuentas INVENTADOS. Se borra cuando la API real tenga estas rutas: el
// marketplace y la flota en la ALV-03 (#130) y la sesión en la ALV-01 (#128).
// Uso: npm run api:ejemplo, con el backend parado.
import { randomUUID } from 'node:crypto';
import { createServer } from 'node:http';

const PUERTO = 3000;
const WEB = 'http://localhost:8000';

const foto = (nombre, orden = 0) => ({ url: `/assets/img/${nombre}.jpg`, orden, portada: orden === 0 });

// Vehículos publicados, que son los que enseña el marketplace. Los tres últimos solo llevan
// los campos de la T-11; el resto añade opcionales de la T-12.
const publicados = [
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

// Flota completa: los publicados y dos que solo ve su empresa. Todos son de la empresa de ejemplo.
const vehiculos = [
  ...publicados.map((vehiculo, i) => ({
    ...vehiculo, empresaId: 'empresa-1', matricula: `000${i + 1}BBB`, estadoPublicacion: 'publicado',
  })),
  {
    id: 'ejemplo-8', marca: 'Cupra', modelo: 'Formentor', anio: 2024, descripcion: 'En borrador. Texto de ejemplo.',
    precioMensual: 385, duracionRenting: 36, disponibilidad: 'disponible',
    combustible: 'gasolina', transmision: 'automatico', potencia: 150,
    imagenes: [foto('dashboard/cupra-formentor')],
    empresaId: 'empresa-1', matricula: '0008BBB', estadoPublicacion: 'borrador',
  },
  {
    id: 'ejemplo-9', marca: 'Audi', modelo: 'A3 Sportback', anio: 2024, descripcion: 'Retirado. Texto de ejemplo.',
    precioMensual: 399, duracionRenting: 48, disponibilidad: 'ocupado',
    combustible: 'gasolina', transmision: 'automatico',
    imagenes: [foto('dashboard/audi-a3')],
    empresaId: 'empresa-1', matricula: '0009BBB', estadoPublicacion: 'retirado',
  },
];

// Los campos que rellena la empresa, todos obligatorios en la T-11.
const CAMPOS_VEHICULO = [
  'marca', 'modelo', 'matricula', 'anio', 'precioMensual', 'duracionRenting', 'disponibilidad', 'descripcion',
];

// Cuentas inventadas. No son usuarios reales y solo existen en este archivo.
const empresas = [
  { id: 'empresa-1', nombreComercial: 'Rent Sur (ejemplo)', cif: 'B00000000', telefono: '954000000' },
];
const usuarios = [
  { id: 'usuario-1', email: 'cliente@example.com', password: 'ejemplo-cliente', rol: 'cliente', nombre: 'Lucía', apellidos: 'Martín Ruiz' },
  { id: 'usuario-2', email: 'empresa@example.com', password: 'ejemplo-empresa', rol: 'empresa', empresaId: 'empresa-1' },
];

// Solicitudes de renting, con los campos de la T-11 (#108). Los clientes son inventados.
const cliente = (id, nombre, apellidos, email) => ({ id, nombre, apellidos, email });
const lucia = cliente('usuario-1', 'Lucía', 'Martín Ruiz', 'cliente@example.com');
const pablo = cliente('usuario-3', 'Pablo', 'Gómez Vidal', 'pablo@example.com');
const solicitud = (numero, quien, numeroVehiculo, estado, creadoEn, fechaInicioDeseada, duracionMeses) => ({
  id: `solicitud-${numero}`, empresaId: 'empresa-1', cliente: quien, vehiculoId: `ejemplo-${numeroVehiculo}`,
  estado, creadoEn, fechaInicioDeseada, duracionMeses,
  // El precio que vio el cliente: no cambia aunque la empresa edite después el vehículo.
  precioMensual: vehiculos.find((v) => v.id === `ejemplo-${numeroVehiculo}`).precioMensual,
});
const solicitudes = [
  solicitud(1, lucia, 1, 'pendiente', '2026-12-29T09:42:00Z', '2027-02-01T00:00:00Z', 36),
  solicitud(2, pablo, 4, 'pendiente', '2026-12-28T17:15:00Z', '2027-01-15T00:00:00Z', 24),
  solicitud(3, pablo, 2, 'aceptada', '2026-12-22T11:00:00Z', '2027-01-10T00:00:00Z', 48),
  solicitud(4, lucia, 5, 'rechazada', '2026-12-20T10:30:00Z', '2027-01-07T00:00:00Z', 60),
  solicitud(5, lucia, 7, 'cancelada', '2026-12-18T08:05:00Z', '2027-01-07T00:00:00Z', 12),
  // Estas cuatro ya tienen contrato.
  solicitud(6, lucia, 3, 'aceptada', '2026-09-21T09:00:00Z', '2026-10-05T00:00:00Z', 36),
  solicitud(7, pablo, 6, 'aceptada', '2025-02-10T12:20:00Z', '2025-03-01T00:00:00Z', 24),
  solicitud(8, lucia, 7, 'aceptada', '2025-05-12T16:45:00Z', '2025-06-01T00:00:00Z', 12),
  solicitud(9, pablo, 4, 'aceptada', '2026-01-03T10:10:00Z', '2026-01-15T00:00:00Z', 24),
];
// Para probarlo: Pablo pidió el Audi a 499 € y la empresa lo ha subido después a 520 €.
solicitudes[2].precioMensual = 499;

// Contratos, con los campos de la T-11. Las condiciones se copian al crearlos y ya no cambian.
const sumarMeses = (fecha, meses) => {
  const fin = new Date(fecha);
  fin.setUTCMonth(fin.getUTCMonth() + meses);
  return fin.toISOString();
};
const contratoDesde = ({ id, empresaId, cliente: quien, vehiculoId, fechaInicioDeseada, duracionMeses, precioMensual }) => {
  const { matricula, marca, modelo, anio } = vehiculos.find((v) => v.id === vehiculoId);
  return {
    id: randomUUID(), solicitudId: id, empresaId, cliente: quien, vehiculoId,
    vehiculo: { matricula, marca, modelo, anio },
    fechaInicio: fechaInicioDeseada, duracionMeses, precioMensual, estado: 'activo', fechaCierre: null,
  };
};
const contratos = solicitudes.slice(5).map(contratoDesde);
Object.assign(contratos[2], { estado: 'finalizado', fechaCierre: '2026-06-01T00:00:00.000Z' });
Object.assign(contratos[3], { estado: 'cancelado', fechaCierre: '2026-09-30T00:00:00.000Z' });

// Solicitudes de cancelación, con los campos de la T-11: como mucho una pendiente por contrato.
const cancelacion = (numero, contrato, estado, motivo, creadoEn, fechaResolucion = null) => ({
  id: `cancelacion-${numero}`, contratoId: contrato.id, empresaId: contrato.empresaId,
  estado, motivo, creadoEn, fechaResolucion,
});
const cancelaciones = [
  cancelacion(1, contratos[0], 'pendiente', 'Me traslado al extranjero.', '2026-12-28T10:30:00Z'),
  cancelacion(2, contratos[1], 'pendiente', null, '2026-12-27T18:00:00Z'),
  cancelacion(3, contratos[1], 'rechazada', 'Ya no necesito el coche.', '2026-03-02T09:15:00Z', '2026-03-04T11:00:00Z'),
  cancelacion(4, contratos[3], 'aceptada', 'Cambio de trabajo.', '2026-09-28T08:40:00Z', '2026-09-30T00:00:00Z'),
];

// Los días y el fin previsto no se guardan: se calculan al responder (T-09).
function calculos({ fechaInicio, fechaCierre, duracionMeses }) {
  const hasta = fechaCierre ? new Date(fechaCierre) : new Date();
  const dias = Math.floor((hasta - new Date(fechaInicio)) / 86_400_000);
  return { diasTranscurridos: Math.max(0, dias), fechaFinPrevista: sumarMeses(fechaInicio, duracionMeses) };
}

// Cómo lo recibe la empresa.
function contratoParaEmpresa({ cliente: { nombre, apellidos, email }, ...datos }) {
  return {
    ...datos,
    cliente: datos.estado === 'activo' ? { nombre, apellidos, email } : { nombre, apellidos },
    ...calculos(datos),
  };
}

const empresaDe = ({ empresaId }) => {
  const { nombreComercial } = empresas.find((e) => e.id === empresaId);
  return { nombreComercial };
};

// Cómo lo recibe el cliente: con el nombre de la empresa.
function contratoParaCliente({ cliente: quien, ...datos }) {
  return { ...datos, empresa: empresaDe(datos), ...calculos(datos) };
}

// Cómo la recibe el cliente que la ha enviado.
function solicitudParaCliente({ cliente: quien, vehiculoId, ...datos }) {
  const { marca, modelo, anio } = vehiculos.find((v) => v.id === vehiculoId);
  return { ...datos, empresa: empresaDe(datos), vehiculo: { marca, modelo, anio } };
}

// Cómo la recibe la empresa: en lugar de los identificadores, los datos que enseña el panel. El
// correo del cliente solo va mientras la solicitud está activa; después, lo lleva el contrato.
function solicitudParaEmpresa({ cliente: { nombre, apellidos, email }, vehiculoId, ...datos }) {
  const { matricula, marca, modelo, anio } = vehiculos.find((v) => v.id === vehiculoId);
  const conContrato = contratos.some((c) => c.solicitudId === datos.id);
  const activa = datos.estado === 'pendiente' || (datos.estado === 'aceptada' && !conContrato);
  return {
    ...datos,
    cliente: activa ? { nombre, apellidos, email } : { nombre, apellidos },
    vehiculo: { matricula, marca, modelo, anio },
  };
}

// Sesiones en memoria: se pierden al parar el programa. La API real usa un JWT (T-14).
// SEGUNDOS_ACCESO=10 npm run api:ejemplo hace que el acceso caduque antes, para probarlo.
const SEGUNDOS_ACCESO = Number(process.env.SEGUNDOS_ACCESO ?? 15 * 60);
const SEGUNDOS_RENOVACION = 7 * 24 * 60 * 60;
const accesos = new Map();
const renovaciones = new Map();

const cookie = (nombre, valor, segundos, ruta) =>
  `${nombre}=${valor}; HttpOnly; SameSite=Lax; Path=${ruta}; Max-Age=${segundos}`;

function abrirSesion(usuario) {
  const acceso = randomUUID();
  const renovacion = randomUUID();
  accesos.set(acceso, { usuario, caduca: Date.now() + SEGUNDOS_ACCESO * 1000 });
  renovaciones.set(renovacion, usuario);
  return [
    cookie('token_acceso', acceso, SEGUNDOS_ACCESO, '/'),
    cookie('token_renovacion', renovacion, SEGUNDOS_RENOVACION, '/api/v1/auth'),
  ];
}

function leerCookies(peticion) {
  return Object.fromEntries((peticion.headers.cookie ?? '').split('; ').map((par) => par.split('=')));
}

async function leerJson(peticion) {
  let texto = '';
  for await (const trozo of peticion) texto += trozo;
  return JSON.parse(texto || '{}');
}

// PATCH: cambia solo los campos permitidos. El rol, el correo o el CIF se rechazan (ALV-02, #129).
// Un campo opcional se vacía enviando null.
function modificar(recurso, cambios, permitidos) {
  const ajeno = Object.keys(cambios).find((campo) => !permitidos.includes(campo));
  if (ajeno) return { field: ajeno, message: 'Este campo no se puede modificar.' };
  Object.assign(recurso, cambios);
  return null;
}

const sinPassword = ({ password, ...usuario }) => usuario;

// Lo que ve cualquiera: solo lo publicado y sin los datos internos de la empresa. El listado, además,
// solo lleva los disponibles (RF-06); la ficha de uno ocupado se puede abrir con su dirección.
const catalogo = () =>
  vehiculos
    .filter((v) => v.estadoPublicacion === 'publicado')
    .map(({ empresaId, matricula, estadoPublicacion, ...publico }) => publico);

function filtrar(consulta) {
  const min = Number(consulta.get('precioMin') ?? 0);
  const max = Number(consulta.get('precioMax') ?? Infinity);
  const duracion = consulta.get('duracionRenting');

  return catalogo().filter(
    (v) =>
      v.disponibilidad === 'disponible' &&
      v.precioMensual >= min &&
      v.precioMensual <= max &&
      (!duracion || v.duracionRenting === Number(duracion)),
  );
}

createServer(async (peticion, respuesta) => {
  const { pathname, searchParams } = new URL(peticion.url, `http://localhost:${PUERTO}`);
  const responder = (estado, cuerpo, cookies = []) => {
    respuesta.writeHead(estado, {
      'Content-Type': 'application/json; charset=utf-8',
      'Access-Control-Allow-Origin': WEB,
      'Access-Control-Allow-Credentials': 'true',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE',
      'Set-Cookie': cookies,
    });
    respuesta.end(cuerpo === undefined ? undefined : JSON.stringify(cuerpo));
  };
  const correcto = (data, cookies) => responder(200, { success: true, data }, cookies);
  const fallo = (estado, code, message, details = []) =>
    responder(estado, { success: false, error: { code, message, details } });

  // El navegador pregunta antes de enviar JSON a otro puerto (CORS).
  if (peticion.method === 'OPTIONS') {
    responder(204);
    return;
  }

  const cookies = leerCookies(peticion);
  const acceso = accesos.get(cookies.token_acceso);
  const usuario = acceso && acceso.caduca > Date.now() ? acceso.usuario : null;

  switch (`${peticion.method} ${pathname}`) {
    case 'POST /api/v1/auth/login': {
      const { email, password } = await leerJson(peticion);
      const cuenta = usuarios.find((u) => u.email === email?.toLowerCase() && u.password === password);
      if (cuenta) correcto(sinPassword(cuenta), abrirSesion(cuenta));
      else fallo(401, 'UNAUTHENTICATED', 'El correo o la contraseña no son correctos.');
      return;
    }
    case 'POST /api/v1/auth/register/client':
    case 'POST /api/v1/auth/register/company': {
      const datos = await leerJson(peticion);
      const email = datos.email?.toLowerCase();
      const cif = datos.cif?.toUpperCase();

      if ((datos.password ?? '').length < 8) {
        const campo = { field: 'password', message: 'La contraseña debe tener al menos 8 caracteres.' };
        fallo(400, 'INVALID_BODY', 'Revisa los campos marcados.', [campo]);
      } else if (usuarios.some((u) => u.email === email)) {
        fallo(409, 'CONFLICT', 'Ya existe una cuenta con ese correo.');
      } else if (cif && empresas.some((e) => e.cif === cif)) {
        fallo(409, 'CONFLICT', 'Ya existe una cuenta con ese CIF.');
      } else {
        // El rol lo decide la ruta, nunca los datos enviados (T-14, apartado 4.1).
        const cuenta = { id: randomUUID(), email, password: datos.password };
        if (pathname.endsWith('/company')) {
          const { nombreComercial, telefono } = datos;
          const empresa = { id: randomUUID(), nombreComercial, cif, telefono };
          empresas.push(empresa);
          Object.assign(cuenta, { rol: 'empresa', empresaId: empresa.id });
        } else {
          Object.assign(cuenta, { rol: 'cliente', nombre: datos.nombre, apellidos: datos.apellidos, telefono: datos.telefono });
        }
        usuarios.push(cuenta);
        responder(201, { success: true, data: sinPassword(cuenta) });
      }
      return;
    }
    case 'POST /api/v1/auth/refresh': {
      const cuenta = renovaciones.get(cookies.token_renovacion);
      // Cada token de renovación vale una sola vez (T-14, apartado 5.2).
      renovaciones.delete(cookies.token_renovacion);
      if (cuenta) correcto(null, abrirSesion(cuenta));
      else fallo(401, 'UNAUTHENTICATED', 'Inicia sesión para continuar.');
      return;
    }
    case 'POST /api/v1/auth/logout':
      accesos.delete(cookies.token_acceso);
      renovaciones.delete(cookies.token_renovacion);
      responder(204, undefined, [
        cookie('token_acceso', '', 0, '/'),
        cookie('token_renovacion', '', 0, '/api/v1/auth'),
      ]);
      return;
    case 'GET /api/v1/users/me':
      if (usuario) correcto(sinPassword(usuario));
      else fallo(401, 'UNAUTHENTICATED', 'Inicia sesión para continuar.');
      return;
    case 'GET /api/v1/companies/me':
      if (!usuario) fallo(401, 'UNAUTHENTICATED', 'Inicia sesión para continuar.');
      else if (usuario.rol !== 'empresa') fallo(403, 'FORBIDDEN', 'No tienes permiso para realizar esta acción.');
      else correcto(empresas.find((e) => e.id === usuario.empresaId));
      return;
    case 'PATCH /api/v1/users/me':
    case 'PATCH /api/v1/companies/me': {
      const esEmpresa = pathname.endsWith('/companies/me');
      if (!usuario) {
        fallo(401, 'UNAUTHENTICATED', 'Inicia sesión para continuar.');
      } else if (esEmpresa && usuario.rol !== 'empresa') {
        fallo(403, 'FORBIDDEN', 'No tienes permiso para realizar esta acción.');
      } else {
        const recurso = esEmpresa ? empresas.find((e) => e.id === usuario.empresaId) : usuario;
        const permitidos = esEmpresa
          ? ['nombreComercial', 'telefono', 'direccion']
          : ['nombre', 'apellidos', 'telefono'];
        const error = modificar(recurso, await leerJson(peticion), permitidos);
        if (error) fallo(400, 'INVALID_BODY', 'Revisa los campos marcados.', [error]);
        else correcto(sinPassword(recurso));
      }
      return;
    }
    case 'GET /api/v1/vehicles':
      correcto(filtrar(searchParams));
      return;
  }

  // Flota de la empresa: ver todos los vehículos, crear uno (POST) o modificarlo (PUT).
  const rutaFlota = pathname.match(/^\/api\/v1\/companies\/me\/vehicles(?:\/([^/]+))?$/);
  if (rutaFlota) {
    const idFlota = rutaFlota[1];
    const flota = vehiculos.filter((v) => v.empresaId === usuario?.empresaId);
    const actual = flota.find((v) => v.id === idFlota);

    if (!usuario) {
      fallo(401, 'UNAUTHENTICATED', 'Inicia sesión para continuar.');
    } else if (usuario.rol !== 'empresa') {
      fallo(403, 'FORBIDDEN', 'No tienes permiso para realizar esta acción.');
    } else if (peticion.method === 'GET' && !idFlota) {
      correcto(flota);
    } else if ((peticion.method === 'POST' && !idFlota) || (peticion.method === 'PUT' && actual)) {
      const datos = await leerJson(peticion);
      const falta = CAMPOS_VEHICULO.find((campo) => datos[campo] == null || datos[campo] === '');
      if (falta) {
        fallo(400, 'INVALID_BODY', 'Revisa los campos marcados.', [{ field: falta, message: 'Este campo es obligatorio.' }]);
      } else if (vehiculos.some((v) => v.matricula === datos.matricula && v !== actual)) {
        fallo(409, 'CONFLICT', 'Ya existe un vehículo con esa matrícula.');
      } else {
        // Solo se guardan los campos permitidos: ni la empresa ni la publicación se cambian aquí.
        const permitidos = Object.fromEntries(CAMPOS_VEHICULO.map((campo) => [campo, datos[campo]]));
        const vehiculo = actual ?? { id: randomUUID(), empresaId: usuario.empresaId, estadoPublicacion: 'borrador' };
        Object.assign(vehiculo, permitidos);
        if (!actual) vehiculos.push(vehiculo);
        responder(actual ? 200 : 201, { success: true, data: vehiculo });
      }
    } else {
      fallo(404, 'NOT_FOUND', 'No se ha encontrado lo que buscas.');
    }
    return;
  }

  // Publicar un vehículo (POST) o retirarlo del marketplace (DELETE).
  const idPublicacion = pathname.match(/^\/api\/v1\/companies\/me\/vehicles\/([^/]+)\/publication$/)?.[1];
  if (idPublicacion && ['POST', 'DELETE'].includes(peticion.method)) {
    const actual = vehiculos.find((v) => v.id === idPublicacion && v.empresaId === usuario?.empresaId);

    if (!usuario) {
      fallo(401, 'UNAUTHENTICATED', 'Inicia sesión para continuar.');
    } else if (usuario.rol !== 'empresa') {
      fallo(403, 'FORBIDDEN', 'No tienes permiso para realizar esta acción.');
    } else if (!actual) {
      fallo(404, 'NOT_FOUND', 'No se ha encontrado lo que buscas.');
    } else {
      actual.estadoPublicacion = peticion.method === 'POST' ? 'publicado' : 'retirado';
      correcto(actual);
    }
    return;
  }

  // Solicitudes que recibe la empresa: verlas (GET) y aceptar o rechazar una (PATCH).
  const rutaSolicitudes = pathname.match(/^\/api\/v1\/companies\/me\/renting-requests(?:\/([^/]+)\/status)?$/);
  if (rutaSolicitudes) {
    const recibidas = solicitudes.filter((s) => s.empresaId === usuario?.empresaId);
    const actual = recibidas.find((s) => s.id === rutaSolicitudes[1]);

    if (!usuario) {
      fallo(401, 'UNAUTHENTICATED', 'Inicia sesión para continuar.');
    } else if (usuario.rol !== 'empresa') {
      fallo(403, 'FORBIDDEN', 'No tienes permiso para realizar esta acción.');
    } else if (peticion.method === 'GET' && !rutaSolicitudes[1]) {
      correcto(recibidas.map(solicitudParaEmpresa));
    } else if (peticion.method === 'PATCH' && actual) {
      const { estado } = await leerJson(peticion);
      if (!['aceptada', 'rechazada'].includes(estado)) {
        fallo(400, 'INVALID_BODY', 'El estado tiene que ser «aceptada» o «rechazada».');
      } else if (actual.estado !== 'pendiente') {
        fallo(409, 'CONFLICT', 'Esta solicitud ya no está pendiente.');
      } else {
        actual.estado = estado;
        correcto(solicitudParaEmpresa(actual));
      }
    } else {
      fallo(404, 'NOT_FOUND', 'No se ha encontrado lo que buscas.');
    }
    return;
  }

  // Contratos de la empresa: verlos (GET) y crear uno desde una solicitud aceptada (POST).
  const verContratos = peticion.method === 'GET' && pathname === '/api/v1/companies/me/renting-contracts';
  if (verContratos || (peticion.method === 'POST' && pathname === '/api/v1/renting-contracts')) {
    if (!usuario) {
      fallo(401, 'UNAUTHENTICATED', 'Inicia sesión para continuar.');
    } else if (usuario.rol !== 'empresa') {
      fallo(403, 'FORBIDDEN', 'No tienes permiso para realizar esta acción.');
    } else if (verContratos) {
      correcto(contratos.filter((c) => c.empresaId === usuario.empresaId).map(contratoParaEmpresa));
    } else {
      const { solicitudId } = await leerJson(peticion);
      const origen = solicitudes.find((s) => s.id === solicitudId && s.empresaId === usuario.empresaId);
      const ocupable = vehiculos.find((v) => v.id === origen?.vehiculoId);
      if (!origen) {
        fallo(404, 'NOT_FOUND', 'No se ha encontrado la solicitud.');
      } else if (origen.estado !== 'aceptada') {
        fallo(409, 'CONFLICT', 'Solo se puede crear un contrato desde una solicitud aceptada.');
      } else if (contratos.some((c) => c.solicitudId === solicitudId)) {
        fallo(409, 'CONFLICT', 'Esta solicitud ya tiene un contrato.');
      } else if (ocupable.disponibilidad !== 'disponible') {
        fallo(409, 'CONFLICT', 'El vehículo ya está ocupado.');
      } else {
        // Las dos cosas a la vez: en la API real, dentro de una transacción (T-11).
        const contrato = contratoDesde(origen);
        contratos.push(contrato);
        ocupable.disponibilidad = 'ocupado';
        responder(201, { success: true, data: contratoParaEmpresa(contrato) });
      }
    }
    return;
  }

  // Cancelaciones que recibe la empresa: verlas (GET) y aceptar o rechazar una (PATCH).
  const rutaCancelaciones = pathname.match(/^\/api\/v1\/companies\/me\/cancellation-requests(?:\/([^/]+)\/status)?$/);
  if (rutaCancelaciones) {
    const recibidas = cancelaciones.filter((c) => c.empresaId === usuario?.empresaId);
    const actual = recibidas.find((c) => c.id === rutaCancelaciones[1]);

    if (!usuario) {
      fallo(401, 'UNAUTHENTICATED', 'Inicia sesión para continuar.');
    } else if (usuario.rol !== 'empresa') {
      fallo(403, 'FORBIDDEN', 'No tienes permiso para realizar esta acción.');
    } else if (peticion.method === 'GET' && !rutaCancelaciones[1]) {
      correcto(recibidas);
    } else if (peticion.method === 'PATCH' && actual) {
      const { estado } = await leerJson(peticion);
      if (!['aceptada', 'rechazada'].includes(estado)) {
        fallo(400, 'INVALID_BODY', 'El estado tiene que ser «aceptada» o «rechazada».');
      } else if (actual.estado !== 'pendiente') {
        fallo(409, 'CONFLICT', 'Esta cancelación ya no está pendiente.');
      } else {
        const fechaResolucion = new Date().toISOString();
        Object.assign(actual, { estado, fechaResolucion });
        if (estado === 'aceptada') {
          // Las tres cosas a la vez: en la API real, dentro de una transacción (T-11).
          const contrato = contratos.find((c) => c.id === actual.contratoId);
          Object.assign(contrato, { estado: 'cancelado', fechaCierre: fechaResolucion });
          vehiculos.find((v) => v.id === contrato.vehiculoId).disponibilidad = 'disponible';
        }
        correcto(actual);
      }
    } else {
      fallo(404, 'NOT_FOUND', 'No se ha encontrado lo que buscas.');
    }
    return;
  }

  // Solicitar un renting desde la ficha del vehículo (HU-14).
  if (peticion.method === 'POST' && pathname === '/api/v1/renting-requests') {
    const { vehiculoId, fechaInicioDeseada, duracionMeses } = await leerJson(peticion);
    const pedido = vehiculos.find((v) => v.id === vehiculoId && v.estadoPublicacion === 'publicado');
    const hoy = new Date().toISOString().slice(0, 10);

    if (!usuario) {
      fallo(401, 'UNAUTHENTICATED', 'Inicia sesión para continuar.');
    } else if (usuario.rol !== 'cliente') {
      fallo(403, 'FORBIDDEN', 'No tienes permiso para realizar esta acción.');
    } else if (!/^\d{4}-\d{2}-\d{2}$/.test(fechaInicioDeseada ?? '')) {
      const campo = { field: 'fechaInicioDeseada', message: 'La fecha no es válida.' };
      fallo(400, 'INVALID_BODY', 'Revisa los campos marcados.', [campo]);
    } else if (fechaInicioDeseada < hoy) {
      const campo = { field: 'fechaInicioDeseada', message: 'La fecha no puede ser anterior a hoy.' };
      fallo(422, 'UNPROCESSABLE_CONTENT', 'Revisa los campos marcados.', [campo]);
    } else if (!Number.isInteger(duracionMeses) || duracionMeses < 1) {
      const campo = { field: 'duracionMeses', message: 'La duración no es válida.' };
      fallo(400, 'INVALID_BODY', 'Revisa los campos marcados.', [campo]);
    } else if (!pedido) {
      fallo(404, 'NOT_FOUND', 'Este vehículo no existe o ya no está publicado.');
    } else if (pedido.disponibilidad !== 'disponible') {
      fallo(409, 'CONFLICT', 'Este vehículo ya no está disponible.');
    } else {
      // La empresa y el precio salen del vehículo, no de lo que envía el navegador (T-11).
      const nueva = {
        id: randomUUID(), empresaId: pedido.empresaId, cliente: usuario, vehiculoId, estado: 'pendiente',
        creadoEn: new Date().toISOString(), fechaInicioDeseada: `${fechaInicioDeseada}T00:00:00.000Z`,
        duracionMeses, precioMensual: pedido.precioMensual,
      };
      solicitudes.push(nueva);
      responder(201, { success: true, data: solicitudParaCliente(nueva) });
    }
    return;
  }

  // Zona del cliente: solo ve y cambia lo suyo. La API real responde 403 si es de otro (T-16); aquí, 404.
  const verMisSolicitudes = peticion.method === 'GET' && pathname === '/api/v1/users/me/renting-requests';
  const verMisContratos = peticion.method === 'GET' && pathname === '/api/v1/users/me/renting-contracts';
  const idACancelar = pathname.match(/^\/api\/v1\/renting-contracts\/([^/]+)\/cancellation-requests$/)?.[1];
  const pedirCancelacion = peticion.method === 'POST' && idACancelar;

  if (verMisSolicitudes || verMisContratos || pedirCancelacion) {
    const suyos = contratos.filter((c) => c.cliente.id === usuario?.id);

    if (!usuario) {
      fallo(401, 'UNAUTHENTICATED', 'Inicia sesión para continuar.');
    } else if (usuario.rol !== 'cliente') {
      fallo(403, 'FORBIDDEN', 'No tienes permiso para realizar esta acción.');
    } else if (verMisSolicitudes) {
      correcto(solicitudes.filter((s) => s.cliente.id === usuario.id).map(solicitudParaCliente));
    } else if (verMisContratos) {
      correcto(suyos.map(contratoParaCliente));
    } else {
      const contrato = suyos.find((c) => c.id === idACancelar);
      const { motivo } = await leerJson(peticion);
      if (!contrato) {
        fallo(404, 'NOT_FOUND', 'No se ha encontrado el contrato.');
      } else if (contrato.estado !== 'activo') {
        fallo(409, 'CONFLICT', 'Solo se puede cancelar un contrato activo.');
      } else if (cancelaciones.some((c) => c.contratoId === contrato.id && c.estado === 'pendiente')) {
        fallo(409, 'CONFLICT', 'Ya has pedido cancelar este contrato.');
      } else {
        const nueva = cancelacion(randomUUID(), contrato, 'pendiente', motivo ?? null, new Date().toISOString());
        cancelaciones.push(nueva);
        responder(201, { success: true, data: nueva });
      }
    }
    return;
  }

  const id = pathname.match(/^\/api\/v1\/vehicles\/([^/]+)$/)?.[1];
  const vehiculo = catalogo().find((v) => v.id === id);
  if (peticion.method === 'GET' && vehiculo) correcto(vehiculo);
  else fallo(404, 'NOT_FOUND', 'No se ha encontrado lo que buscas.');
}).listen(PUERTO, () => {
  console.log(`API de EJEMPLO (datos inventados) en http://localhost:${PUERTO}/api/v1/vehicles`);
});
