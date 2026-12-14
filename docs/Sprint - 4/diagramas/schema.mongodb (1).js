/* =============================================================================
 * MAHARent · Estructura física de la base de datos (MongoDB)
 * Fichero: /database/schema.mongodb.js
 *
 * Crea (o actualiza) las 7 colecciones del modelo lógico con sus validadores
 * ($jsonSchema + reglas entre campos) y sus índices.
 *
 *   Colecciones: empresas, usuarios, suscripciones, vehiculos,
 *                solicitudes, contratos, cancelaciones
 *
 * Uso (mongosh):
 *   mongosh "<cadena de conexión de Atlas>" --file database/schema.mongodb.js
 *
 * Requisitos:
 *   - MongoDB 6.0 o superior (los índices únicos parciales usan $in).
 *   - Un usuario con permisos para crear colecciones e índices.
 *
 * Es idempotente: si una colección ya existe se actualiza su validador con
 * collMod; los índices se crean solo si no existen. Si cambias las opciones de
 * un índice existente hay que borrarlo antes (db.<coleccion>.dropIndex("nombre")).
 *
 * Convenciones:
 *   - Todas las colecciones: validationLevel "strict" y validationAction "error".
 *   - Referencias entre colecciones: ObjectId (MongoDB no impone claves foráneas;
 *     la existencia del documento referenciado la comprueba el backend).
 *   - Los importes y contadores usan bsonType "number" con minimum y, si son
 *     enteros, multipleOf 1: así valen tanto los int32 del driver de Node como
 *     los double de mongosh.
 *   - createdAt y updatedAt los rellena el backend (Mongoose timestamps).
 * ========================================================================== */

const DB_NAME = 'maharent';
const maharent = db.getSiblingDB(DB_NAME);

/* ----------------------------- Bloques reutilizables ---------------------- */
const oid = { bsonType: 'objectId' };
const date = { bsonType: 'date' };
const bool = { bsonType: 'bool' };
const str = (extra = {}) => ({ bsonType: 'string', ...extra });
const en = (valores) => ({ bsonType: 'string', enum: valores });
const entero = (min, max) => ({
  bsonType: 'number', multipleOf: 1, minimum: min, ...(max !== undefined ? { maximum: max } : {}),
});
const importe = () => ({ bsonType: 'number', minimum: 0 });

const RE_EMAIL = '^[a-z0-9._%+\\-]+@[a-z0-9.\\-]+\\.[a-z]{2,}$'; // solo minúsculas
const RE_TELEFONO = '^\\+?[0-9 ]{9,15}$';
const RE_CIF = '^[ABCDEFGHJNPQRSUVW][0-9]{7}[0-9A-J]$';
const RE_DNI = '^([0-9]{8}[A-Z]|[XYZ][0-9]{7}[A-Z])$';
const RE_MATRICULA = '^[A-Z0-9]{6,8}$';
const RE_NUM_CONTRATO = '^MR-[0-9]{4}-[0-9]{6}$'; // p. ej. MR-2026-000123

const direccion = {
  bsonType: 'object',
  additionalProperties: false,
  properties: {
    calle: str({ maxLength: 150 }),
    numero: str({ maxLength: 10 }),
    codigoPostal: str({ pattern: '^[0-9]{5}$' }),
    ciudad: str({ maxLength: 80 }),
    provincia: str({ maxLength: 80 }),
    pais: str({ maxLength: 60 }),
  },
};

// Política de cancelación anticipada (se define en el vehículo y se copia al contrato)
const politicaCancelacion = {
  bsonType: 'object',
  required: ['tipo', 'preavisoDias'],
  additionalProperties: false,
  properties: {
    tipo: en(['sin_penalizacion', 'cuotas_fijas', 'porcentaje_restante']),
    valor: { bsonType: 'number', minimum: 0 },
    preavisoDias: entero(0, 365),
  },
  anyOf: [
    { properties: { tipo: { enum: ['sin_penalizacion'] } } },
    { required: ['valor'], properties: { tipo: { enum: ['cuotas_fijas'] } } },
    { required: ['valor'], properties: { tipo: { enum: ['porcentaje_restante'] }, valor: { maximum: 100 } } },
  ],
};

const ESTADO_EMPRESA = ['pendiente', 'activa', 'suspendida', 'baja'];
const ESTADO_USUARIO = ['pendiente', 'activo', 'suspendido', 'baja'];
const ROLES = ['cliente', 'empresa_admin', 'empresa_gestor', 'empresa_comercial', 'admin'];
const ROLES_EMPRESA = ['empresa_admin', 'empresa_gestor', 'empresa_comercial'];
const ESTADO_SUSCRIPCION = ['prueba', 'activa', 'vencida', 'cancelada'];
const ESTADO_VEHICULO = ['borrador', 'activo', 'archivado'];
const ESTADO_SOLICITUD = ['pendiente', 'aceptada', 'rechazada', 'cancelada'];
const ESTADO_CONTRATO = ['borrador', 'enviado', 'firmado', 'en_curso', 'finalizado', 'cancelado'];
const ESTADO_CANCELACION = ['pendiente', 'aceptada', 'rechazada', 'retirada'];

/* ------------------------------ Validadores ------------------------------- */

// 1. EMPRESAS
const vEmpresas = {
  $jsonSchema: {
    bsonType: 'object',
    required: ['nombreComercial', 'razonSocial', 'cif', 'email', 'telefono', 'estado', 'createdAt', 'updatedAt'],
    additionalProperties: false,
    properties: {
      _id: oid,
      nombreComercial: str({ minLength: 2, maxLength: 120 }),
      razonSocial: str({ minLength: 2, maxLength: 200 }),
      cif: str({ pattern: RE_CIF }),
      email: str({ pattern: RE_EMAIL }),
      telefono: str({ pattern: RE_TELEFONO }),
      direccion,
      logo: str({ maxLength: 500 }),
      descripcion: str({ maxLength: 2000 }),
      estado: en(ESTADO_EMPRESA),
      createdAt: date,
      updatedAt: date,
    },
  },
};

// 2. USUARIOS  (rol + empresaId: los roles de empresa llevan empresaId; cliente y admin no)
const vUsuarios = {
  $and: [
    {
      $jsonSchema: {
        bsonType: 'object',
        required: ['email', 'passwordHash', 'nombre', 'apellidos', 'rol', 'estado', 'emailVerificado', 'createdAt', 'updatedAt'],
        additionalProperties: false,
        properties: {
          _id: oid,
          email: str({ pattern: RE_EMAIL }),
          passwordHash: str({ minLength: 20, maxLength: 255 }),
          nombre: str({ minLength: 1, maxLength: 80 }),
          apellidos: str({ minLength: 1, maxLength: 120 }),
          telefono: str({ pattern: RE_TELEFONO }),
          dni: str({ pattern: RE_DNI }),
          direccion,
          rol: en(ROLES),
          empresaId: oid,
          estado: en(ESTADO_USUARIO),
          emailVerificado: bool,
          ultimoAcceso: date,
          createdAt: date,
          updatedAt: date,
        },
      },
    },
    {
      $or: [
        { rol: { $in: ROLES_EMPRESA }, empresaId: { $type: 'objectId' } },
        { rol: { $in: ['cliente', 'admin'] }, empresaId: null },
      ],
    },
  ],
};

// 3. SUSCRIPCIONES  (en estado "prueba" debe existir fechaFinPrueba)
const vSuscripciones = {
  $and: [
    {
      $jsonSchema: {
        bsonType: 'object',
        required: ['empresaId', 'plan', 'periodicidad', 'metodoPago', 'fechaInicio', 'estado', 'createdAt', 'updatedAt'],
        additionalProperties: false,
        properties: {
          _id: oid,
          empresaId: oid,
          plan: en(['starter', 'pro', 'enterprise']),
          periodicidad: en(['mensual', 'anual']),
          metodoPago: en(['sepa', 'tarjeta']),
          referenciaPago: str({ maxLength: 120 }),
          fechaInicio: date,
          fechaFinPrueba: date,
          fechaFin: date,
          estado: en(ESTADO_SUSCRIPCION),
          createdAt: date,
          updatedAt: date,
        },
      },
    },
    { $or: [{ estado: { $ne: 'prueba' } }, { fechaFinPrueba: { $type: 'date' } }] },
  ],
};

// 4. VEHICULOS  (incluye la oferta del marketplace: publicado, precio, condiciones...)
const vVehiculos = {
  $and: [
    {
      $jsonSchema: {
        bsonType: 'object',
        required: [
          'empresaId', 'matricula', 'marca', 'modelo', 'anio', 'categoria', 'combustible',
          'transmision', 'estado', 'publicado', 'disponibilidad', 'createdAt', 'updatedAt',
        ],
        additionalProperties: false,
        properties: {
          _id: oid,
          empresaId: oid,
          // características del vehículo
          matricula: str({ pattern: RE_MATRICULA }),
          marca: str({ minLength: 1, maxLength: 60 }),
          modelo: str({ minLength: 1, maxLength: 80 }),
          version: str({ maxLength: 120 }),
          anio: entero(1980, 2100),
          categoria: str({ minLength: 2, maxLength: 40 }),
          combustible: en(['gasolina', 'diesel', 'hibrido', 'hibrido_enchufable', 'electrico', 'gas']),
          transmision: en(['manual', 'automatico']),
          potencia: entero(1, 2000),
          numeroPlazas: entero(1, 9),
          numeroPuertas: entero(2, 6),
          kilometraje: entero(0),
          color: str({ maxLength: 40 }),
          descripcion: str({ maxLength: 2000 }),
          imagenes: {
            bsonType: 'array',
            maxItems: 20,
            items: {
              bsonType: 'object',
              required: ['url', 'orden'],
              additionalProperties: false,
              properties: {
                url: str({ minLength: 1, maxLength: 500 }),
                orden: entero(0, 99),
                portada: bool,
              },
            },
          },
          modelo3d: {
            bsonType: 'object',
            required: ['estado'],
            additionalProperties: false,
            properties: {
              estado: en(['pendiente', 'procesando', 'listo', 'error']),
              archivo: str({ maxLength: 500 }),
            },
          },
          estado: en(ESTADO_VEHICULO),
          // oferta en el marketplace
          publicado: bool,
          precioMensual: importe(),
          duracionMinMeses: entero(1, 120),
          duracionMaxMeses: entero(1, 120),
          kmIncluidosAnio: entero(0),
          fianza: importe(),
          condiciones: str({ maxLength: 5000 }),
          permiteRenovacion: bool,
          politicaCancelacion,
          disponibilidad: en(['disponible', 'reservado', 'en_renting']),
          fechaPublicacion: date,
          motivoRetirada: str({ maxLength: 500 }),
          createdAt: date,
          updatedAt: date,
        },
      },
    },
    // Un vehículo solo puede estar publicado si está activo y la oferta está completa
    {
      $or: [
        { publicado: false },
        {
          publicado: true,
          estado: 'activo',
          precioMensual: { $gt: 0 },
          duracionMinMeses: { $gte: 1 },
          duracionMaxMeses: { $gte: 1 },
          kmIncluidosAnio: { $gte: 0 },
          politicaCancelacion: { $type: 'object' },
          'imagenes.0': { $exists: true },
          $expr: { $lte: ['$duracionMinMeses', '$duracionMaxMeses'] },
        },
      ],
    },
  ],
};

// 5. SOLICITUDES  (nueva o renovación de renting)
const vSolicitudes = {
  $and: [
    {
      $jsonSchema: {
        bsonType: 'object',
        required: ['tipo', 'usuarioId', 'vehiculoId', 'fechaInicioDeseada', 'duracionMeses', 'estado', 'createdAt', 'updatedAt'],
        additionalProperties: false,
        properties: {
          _id: oid,
          tipo: en(['nueva', 'renovacion']),
          usuarioId: oid,
          vehiculoId: oid,
          contratoAnteriorId: oid,
          fechaInicioDeseada: date,
          duracionMeses: entero(1, 120),
          mensaje: str({ maxLength: 1000 }),
          estado: en(ESTADO_SOLICITUD),
          empleadoRevisorId: oid,
          fechaResolucion: date,
          motivoRechazo: str({ maxLength: 500 }),
          createdAt: date,
          updatedAt: date,
        },
      },
    },
    // contratoAnteriorId solo en renovaciones
    {
      $or: [
        { tipo: 'nueva', contratoAnteriorId: null },
        { tipo: 'renovacion', contratoAnteriorId: { $type: 'objectId' } },
      ],
    },
    // si se resuelve, queda constancia de quién y cuándo (y del motivo si se rechaza)
    {
      $or: [
        { estado: { $in: ['pendiente', 'cancelada'] } },
        { estado: 'aceptada', empleadoRevisorId: { $type: 'objectId' }, fechaResolucion: { $type: 'date' } },
        {
          estado: 'rechazada', empleadoRevisorId: { $type: 'objectId' },
          fechaResolucion: { $type: 'date' }, motivoRechazo: { $type: 'string' },
        },
      ],
    },
  ],
};

// 6. CONTRATOS
const vContratos = {
  $and: [
    {
      $jsonSchema: {
        bsonType: 'object',
        required: [
          'numero', 'solicitudId', 'usuarioId', 'vehiculoId', 'empresaId', 'fechaInicio', 'duracionMeses',
          'fechaFin', 'precioMensual', 'fianza', 'kmIncluidosAnio', 'politicaCancelacion', 'estado',
          'createdAt', 'updatedAt',
        ],
        additionalProperties: false,
        properties: {
          _id: oid,
          numero: str({ pattern: RE_NUM_CONTRATO }),
          solicitudId: oid,
          usuarioId: oid,
          vehiculoId: oid,
          empresaId: oid,
          empleadoId: oid,
          contratoAnteriorId: oid,
          fechaInicio: date,
          duracionMeses: entero(1, 120),
          fechaFin: date,
          precioMensual: { bsonType: 'number', minimum: 0, exclusiveMinimum: true },
          fianza: importe(),
          kmIncluidosAnio: entero(0),
          condiciones: str({ maxLength: 5000 }),
          politicaCancelacion,
          fechaFirma: date,
          pdf: str({ maxLength: 500 }),
          estado: en(ESTADO_CONTRATO),
          createdAt: date,
          updatedAt: date,
        },
      },
    },
    { $expr: { $gt: ['$fechaFin', '$fechaInicio'] } },
    // un contrato firmado, en curso o finalizado tiene fecha de firma
    { $or: [{ estado: { $in: ['borrador', 'enviado', 'cancelado'] } }, { fechaFirma: { $type: 'date' } }] },
  ],
};

// 7. CANCELACIONES (anticipadas)
const vCancelaciones = {
  $and: [
    {
      $jsonSchema: {
        bsonType: 'object',
        required: ['contratoId', 'motivo', 'fechaSolicitud', 'fechaEfectoDeseada', 'penalizacionCalculada', 'estado', 'createdAt', 'updatedAt'],
        additionalProperties: false,
        properties: {
          _id: oid,
          contratoId: oid,
          motivo: str({ minLength: 3, maxLength: 1000 }),
          fechaSolicitud: date,
          fechaEfectoDeseada: date,
          penalizacionCalculada: importe(),
          penalizacionFinal: importe(),
          estado: en(ESTADO_CANCELACION),
          empleadoId: oid,
          fechaResolucion: date,
          comentarioResolucion: str({ maxLength: 1000 }),
          createdAt: date,
          updatedAt: date,
        },
      },
    },
    { $expr: { $gte: ['$fechaEfectoDeseada', '$fechaSolicitud'] } },
    // la empresa puede reducir la penalización, nunca subirla
    {
      $or: [
        { penalizacionFinal: { $exists: false } },
        { $expr: { $lte: ['$penalizacionFinal', '$penalizacionCalculada'] } },
      ],
    },
    // si se resuelve, queda constancia de quién y cuándo; si se acepta, hay penalización final
    {
      $or: [
        { estado: { $in: ['pendiente', 'retirada'] } },
        {
          estado: 'aceptada', empleadoId: { $type: 'objectId' },
          fechaResolucion: { $type: 'date' }, penalizacionFinal: { $type: 'number' },
        },
        { estado: 'rechazada', empleadoId: { $type: 'objectId' }, fechaResolucion: { $type: 'date' } },
      ],
    },
  ],
};

/* -------------------------------- Índices --------------------------------- */
const indices = {
  empresas: [
    { key: { cif: 1 }, name: 'uq_cif', unique: true },
    { key: { estado: 1, nombreComercial: 1 }, name: 'ix_estado_nombre' },
  ],
  usuarios: [
    { key: { email: 1 }, name: 'uq_email', unique: true },
    {
      key: { empresaId: 1, rol: 1 }, name: 'ix_empresa_rol',
      partialFilterExpression: { empresaId: { $exists: true } },
    },
  ],
  suscripciones: [
    { key: { empresaId: 1, fechaInicio: -1 }, name: 'ix_empresa_inicio' },
    {
      // una sola suscripción vigente (prueba o activa) por empresa
      key: { empresaId: 1 }, name: 'uq_empresa_suscripcion_vigente', unique: true,
      partialFilterExpression: { estado: { $in: ['prueba', 'activa'] } },
    },
    { key: { estado: 1, fechaFin: 1 }, name: 'ix_estado_fin' },
  ],
  vehiculos: [
    { key: { matricula: 1 }, name: 'uq_matricula', unique: true },
    { key: { empresaId: 1, estado: 1, publicado: 1 }, name: 'ix_empresa_estado_publicado' },
    {
      // listado y filtros del marketplace: solo indexa los vehículos publicados
      key: { disponibilidad: 1, precioMensual: 1 }, name: 'ix_marketplace_precio',
      partialFilterExpression: { publicado: true },
    },
    {
      key: { categoria: 1, combustible: 1, transmision: 1, precioMensual: 1 }, name: 'ix_marketplace_filtros',
      partialFilterExpression: { publicado: true },
    },
    {
      // buscador de texto (base del buscador inteligente)
      key: { marca: 'text', modelo: 'text', version: 'text', descripcion: 'text' },
      name: 'tx_busqueda',
      weights: { marca: 10, modelo: 10, version: 5, descripcion: 1 },
      default_language: 'spanish',
    },
  ],
  solicitudes: [
    { key: { usuarioId: 1, createdAt: -1 }, name: 'ix_usuario_fecha' },
    { key: { vehiculoId: 1, estado: 1, createdAt: -1 }, name: 'ix_vehiculo_estado_fecha' },
    {
      // un cliente no puede tener dos solicitudes pendientes del mismo vehículo
      key: { usuarioId: 1, vehiculoId: 1 }, name: 'uq_solicitud_pendiente_usuario_vehiculo', unique: true,
      partialFilterExpression: { estado: 'pendiente' },
    },
    {
      // una sola renovación pendiente por contrato
      key: { contratoAnteriorId: 1 }, name: 'uq_renovacion_pendiente_contrato', unique: true,
      partialFilterExpression: { tipo: 'renovacion', estado: 'pendiente' },
    },
  ],
  contratos: [
    { key: { numero: 1 }, name: 'uq_numero', unique: true },
    { key: { solicitudId: 1 }, name: 'uq_solicitud', unique: true }, // relación 1 : 0..1
    {
      // un contrato solo puede renovarse una vez
      key: { contratoAnteriorId: 1 }, name: 'uq_contrato_anterior', unique: true,
      partialFilterExpression: { contratoAnteriorId: { $exists: true } },
    },
    { key: { usuarioId: 1, estado: 1 }, name: 'ix_usuario_estado' },
    { key: { empresaId: 1, estado: 1, fechaFin: 1 }, name: 'ix_empresa_estado_fin' },
    { key: { vehiculoId: 1, fechaInicio: 1, fechaFin: 1 }, name: 'ix_vehiculo_periodo' },
  ],
  cancelaciones: [
    { key: { contratoId: 1, createdAt: -1 }, name: 'ix_contrato_fecha' },
    {
      // una sola cancelación pendiente por contrato
      key: { contratoId: 1 }, name: 'uq_cancelacion_pendiente_contrato', unique: true,
      partialFilterExpression: { estado: 'pendiente' },
    },
    { key: { estado: 1, fechaSolicitud: -1 }, name: 'ix_estado_fecha' },
  ],
};

/* ------------------------------- Ejecución -------------------------------- */
const validadores = {
  empresas: vEmpresas,
  usuarios: vUsuarios,
  suscripciones: vSuscripciones,
  vehiculos: vVehiculos,
  solicitudes: vSolicitudes,
  contratos: vContratos,
  cancelaciones: vCancelaciones,
};

const opciones = { validationLevel: 'strict', validationAction: 'error' };
const existentes = maharent.getCollectionNames();

for (const [nombre, validator] of Object.entries(validadores)) {
  if (existentes.includes(nombre)) {
    maharent.runCommand({ collMod: nombre, validator, ...opciones });
    print(`collMod  ${nombre}`);
  } else {
    maharent.createCollection(nombre, { validator, ...opciones });
    print(`create   ${nombre}`);
  }
  maharent.runCommand({ createIndexes: nombre, indexes: indices[nombre] });
  print(`indexes  ${nombre}: ${indices[nombre].length}`);
}

print('\nEstructura de MAHARent lista en la base de datos "' + DB_NAME + '".');
