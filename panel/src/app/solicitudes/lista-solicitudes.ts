import {
  afterNextRender,
  Component,
  computed,
  ElementRef,
  inject,
  Injector,
  signal,
  viewChild,
} from '@angular/core';
import { textosVehiculo } from '@web/paginas/vehiculo-comun.js';
import { Aviso, TextoAviso } from '../aviso/aviso';
import { Decision, Solicitud, Solicitudes } from './solicitudes';

// Cómo se ve cada estado; clase es un modificador de .badge o de .status en el SCSS.
const ESTADOS = {
  pendiente: { texto: 'Pendiente', clase: 'badge--warning' },
  aceptada: { texto: 'Aceptada', clase: 'status status--renting' },
  rechazada: { texto: 'Rechazada', clase: 'status status--draft' },
  cancelada: { texto: 'Cancelada por el cliente', clase: 'status status--draft' },
};

const FILTROS = [
  { nombre: 'Todas', cumple: () => true },
  { nombre: 'Pendientes', cumple: (s: Solicitud) => s.estado === 'pendiente' },
  { nombre: 'Aceptadas', cumple: (s: Solicitud) => s.estado === 'aceptada' },
  { nombre: 'Rechazadas', cumple: (s: Solicitud) => s.estado === 'rechazada' },
];

// El inicio es un día sin hora, guardado en UTC. Sin timeZone podría verse el día anterior.
const formatoDia = new Intl.DateTimeFormat('es-ES', { dateStyle: 'long', timeZone: 'UTC' });
const formatoRecibida = new Intl.DateTimeFormat('es-ES', { dateStyle: 'long', timeStyle: 'short' });

// Lo que se ve de cada solicitud.
function crearFicha(solicitud: Solicitud) {
  const { cliente, vehiculo, estado } = solicitud;
  const { nombre, precio } = textosVehiculo(vehiculo);
  const activa = estado === 'pendiente' || estado === 'aceptada';
  return {
    solicitud,
    cliente: [cliente.nombre, cliente.apellidos].filter(Boolean).join(' ') || 'Cliente sin nombre',
    // El correo solo hace falta mientras la solicitud sigue adelante.
    email: activa ? cliente.email : undefined,
    vehiculo: `${nombre} (${vehiculo.matricula})`,
    precio: `${precio}/mes`,
    duracion: solicitud.duracionMeses === 1 ? '1 mes' : `${solicitud.duracionMeses} meses`,
    inicio: formatoDia.format(new Date(solicitud.fechaInicioDeseada)),
    recibida: formatoRecibida.format(new Date(solicitud.creadoEn)),
    estado: ESTADOS[estado],
  };
}

@Component({
  selector: 'app-lista-solicitudes',
  imports: [Aviso],
  templateUrl: './lista-solicitudes.html',
})
export class ListaSolicitudes {
  private readonly servicio = inject(Solicitudes);
  private readonly injector = inject(Injector);
  private readonly ventana = viewChild.required<ElementRef<HTMLDialogElement>>('ventana');

  // null mientras se cargan.
  private readonly solicitudes = signal<Solicitud[] | null>(null);
  protected readonly filtro = signal(FILTROS[0]);
  protected readonly error = signal('');
  protected readonly resultado = signal<TextoAviso | null>(null);

  // Lo que se está confirmando en la ventana: qué solicitud y si se acepta o se rechaza.
  protected readonly porConfirmar = signal<{
    ficha: ReturnType<typeof crearFicha>;
    decision: Decision;
  } | null>(null);
  protected readonly errorAlResolver = signal('');
  protected readonly enviando = signal(false);

  // Primero las pendientes, que esperan respuesta. Dentro de cada grupo, las más recientes.
  protected readonly fichas = computed(() =>
    (this.solicitudes() ?? [])
      .filter(this.filtro().cumple)
      .sort(
        (a, b) =>
          Number(b.estado === 'pendiente') - Number(a.estado === 'pendiente') ||
          b.creadoEn.localeCompare(a.creadoEn),
      )
      .map(crearFicha),
  );
  protected readonly pestanas = computed(() =>
    FILTROS.map((filtro) => ({
      filtro,
      total: (this.solicitudes() ?? []).filter(filtro.cumple).length,
    })),
  );

  // El aviso que se lee en lugar de la lista. Vacío si hay solicitudes que enseñar.
  protected readonly aviso = computed(() => {
    if (this.error()) return this.error();
    if (!this.solicitudes()) return 'Cargando solicitudes…';
    if (this.solicitudes()?.length === 0) return 'Todavía no has recibido solicitudes.';
    return this.fichas().length === 0 ? 'No tienes solicitudes en este estado.' : '';
  });

  constructor() {
    this.cargar();
  }

  protected async cargar(): Promise<void> {
    this.error.set('');
    try {
      this.solicitudes.set(await this.servicio.listar());
    } catch (error) {
      this.error.set((error as Error).message);
    }
  }

  // Se pide confirmación porque una solicitud resuelta no puede volver a estar pendiente (T-11).
  protected confirmar(ficha: ReturnType<typeof crearFicha>, decision: Decision): void {
    this.porConfirmar.set({ ficha, decision });
    this.errorAlResolver.set('');
    this.ventana().nativeElement.showModal();
  }

  protected cerrar(): void {
    this.ventana().nativeElement.close();
  }

  protected async resolver(): Promise<void> {
    const pedido = this.porConfirmar();
    if (!pedido || this.enviando()) return;

    const { ficha, decision } = pedido;
    this.enviando.set(true);
    this.errorAlResolver.set('');
    try {
      const resuelta = await this.servicio.resolver(ficha.solicitud, decision);
      this.cerrar();
      this.solicitudes.update((lista) =>
        (lista ?? []).map((s) => (s.id === resuelta.id ? resuelta : s)),
      );
      // Si con el filtro puesto no se vería, se quita para que no parezca que ha desaparecido.
      if (!this.filtro().cumple(resuelta)) this.filtro.set(FILTROS[0]);
      this.resultado.set({ texto: `Solicitud de ${ficha.cliente} ${decision}.` });
      this.enfocar(resuelta.id);
    } catch (error) {
      const { message, status } = error as Error & { status?: number };
      if (status === 409) {
        // Ya no estaba pendiente; por ejemplo, el cliente la ha cancelado. Se vuelve a pedir la lista.
        this.cerrar();
        this.resultado.set({ texto: message, fallo: true });
        await this.cargar();
        this.enfocar(ficha.solicitud.id);
      } else {
        this.errorAlResolver.set(message);
      }
    } finally {
      this.enviando.set(false);
    }
  }

  // Los botones de la solicitud desaparecen al resolverla: el foco pasa a la propia solicitud.
  private enfocar(id: string): void {
    afterNextRender(() => document.getElementById(id)?.focus(), { injector: this.injector });
  }
}
