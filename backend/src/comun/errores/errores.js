// Errores previstos de la API (T-16, apartado 10.1).
// Los servicios solo los lanzan; manejadorErrores los convierte en la respuesta.

export class ErrorApi extends Error {
  constructor(status, code, message, details) {
    super(message);
    this.name = this.constructor.name;
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

// details: lista de { field, message }, uno por cada campo que falla.
export class DatosNoValidos extends ErrorApi {
  constructor(details, message = 'Revisa los campos marcados.') {
    super(400, 'INVALID_BODY', message, details);
  }
}

export class NoAutenticado extends ErrorApi {
  constructor(message = 'Inicia sesión para continuar.') {
    super(401, 'UNAUTHENTICATED', message);
  }
}

export class SinPermiso extends ErrorApi {
  constructor(message = 'No tienes permiso para realizar esta acción.') {
    super(403, 'FORBIDDEN', message);
  }
}

export class NoEncontrado extends ErrorApi {
  constructor(message = 'No se ha encontrado lo que buscas.') {
    super(404, 'NOT_FOUND', message);
  }
}

export class Conflicto extends ErrorApi {
  constructor(message = 'La acción no es posible en el estado actual.') {
    super(409, 'CONFLICT', message);
  }
}

export class TipoNoAdmitido extends ErrorApi {
  constructor(message = 'El formato enviado no está admitido.') {
    super(415, 'UNSUPPORTED_MEDIA_TYPE', message);
  }
}

export class ReglaIncumplida extends ErrorApi {
  constructor(message = 'Los datos no cumplen las reglas de la aplicación.') {
    super(422, 'UNPROCESSABLE_CONTENT', message);
  }
}

export class DemasiadasPeticiones extends ErrorApi {
  constructor(message = 'Has hecho demasiados intentos. Espera unos minutos.') {
    super(429, 'TOO_MANY_REQUESTS', message);
  }
}

export class ServicioNoDisponible extends ErrorApi {
  constructor(message = 'El servicio no está disponible. Inténtalo de nuevo más tarde.') {
    super(503, 'SERVICE_UNAVAILABLE', message);
  }
}
