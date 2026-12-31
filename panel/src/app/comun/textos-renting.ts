// Lo que comparten las páginas de solicitudes y de contratos para enseñar sus datos.

export interface Cliente {
  // El nombre es opcional en la T-11.
  nombre?: string;
  apellidos?: string;
  email?: string;
}

export function nombreCliente({ nombre, apellidos }: Cliente): string {
  return [nombre, apellidos].filter(Boolean).join(' ') || 'Cliente sin nombre';
}

export function textoDuracion(meses: number): string {
  return meses === 1 ? '1 mes' : `${meses} meses`;
}

// El inicio y el fin son días sin hora, guardados en UTC. Sin timeZone podría verse el día anterior.
const formatoDia = new Intl.DateTimeFormat('es-ES', { dateStyle: 'long', timeZone: 'UTC' });

export function textoDia(fecha: string): string {
  return formatoDia.format(new Date(fecha));
}

// Para lo que pasa en un momento exacto, como el envío de una solicitud. En la hora local.
const formatoDiaHora = new Intl.DateTimeFormat('es-ES', { dateStyle: 'long', timeStyle: 'short' });

export function textoDiaHora(fecha: string): string {
  return formatoDiaHora.format(new Date(fecha));
}
