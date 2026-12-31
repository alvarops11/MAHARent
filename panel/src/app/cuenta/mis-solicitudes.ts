import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { textosVehiculo } from '@web/paginas/vehiculo-comun.js';
import { textoDia, textoDiaHora, textoDuracion } from '../comun/textos-renting';
import { Cuenta, MiSolicitud } from './cuenta';

// Cómo se ve cada estado, con lo que significa para el cliente. clase, como en el panel.
const ESTADOS = {
  pendiente: {
    texto: 'Pendiente',
    clase: 'badge--warning',
    explicacion: 'La empresa todavía no ha respondido.',
  },
  aceptada: {
    texto: 'Aceptada',
    clase: 'status status--renting',
    explicacion: 'La empresa la ha aceptado y tiene que crear el contrato.',
  },
  rechazada: {
    texto: 'Rechazada',
    clase: 'status status--draft',
    explicacion: 'La empresa no la ha aceptado.',
  },
  cancelada: {
    texto: 'Cancelada',
    clase: 'status status--draft',
    explicacion: 'Has cancelado esta solicitud.',
  },
};

// Lo que se ve de cada solicitud.
function crearFicha(solicitud: MiSolicitud, conContrato: boolean) {
  const { vehiculo, estado, precioMensual } = solicitud;
  const { nombre, precio } = textosVehiculo({ ...vehiculo, precioMensual });
  return {
    solicitud,
    conContrato,
    vehiculo: nombre,
    empresa: solicitud.empresa.nombreComercial,
    precio: `${precio}/mes`,
    duracion: textoDuracion(solicitud.duracionMeses),
    inicio: textoDia(solicitud.fechaInicioDeseada),
    enviada: textoDiaHora(solicitud.creadoEn),
    estado: ESTADOS[estado],
  };
}

// «Mis solicitudes»: lo que ha pedido el cliente y en qué estado está. Se piden desde la ficha del
// vehículo (frontend/js/paginas/vehiculo.js), donde el botón todavía es de demostración.
@Component({
  selector: 'app-mis-solicitudes',
  imports: [RouterLink],
  templateUrl: './mis-solicitudes.html',
})
export class MisSolicitudes {
  private readonly cuenta = inject(Cuenta);

  // null mientras se cargan.
  private readonly solicitudes = signal<MiSolicitud[] | null>(null);
  // Las que ya tienen contrato. La solicitud no lo dice: lo dice el contrato (T-11).
  private readonly conContrato = signal<ReadonlySet<string>>(new Set());
  protected readonly error = signal('');

  // Las más recientes, primero.
  protected readonly fichas = computed(() =>
    [...(this.solicitudes() ?? [])]
      .sort((a, b) => b.creadoEn.localeCompare(a.creadoEn))
      .map((solicitud) => crearFicha(solicitud, this.conContrato().has(solicitud.id))),
  );

  // El aviso que se lee en lugar de la lista. Vacío si hay solicitudes que enseñar.
  protected readonly aviso = computed(() => {
    if (this.error()) return this.error();
    if (!this.solicitudes()) return 'Cargando tus solicitudes…';
    return this.fichas().length === 0 ? 'Todavía no has solicitado ningún vehículo.' : '';
  });

  constructor() {
    this.cargar();
  }

  protected async cargar(): Promise<void> {
    this.error.set('');
    try {
      const [solicitudes, contratos] = await Promise.all([
        this.cuenta.solicitudes(),
        this.cuenta.contratos(),
      ]);
      this.solicitudes.set(solicitudes);
      this.conContrato.set(new Set(contratos.map((contrato) => contrato.solicitudId)));
    } catch (error) {
      this.error.set((error as Error).message);
    }
  }
}
