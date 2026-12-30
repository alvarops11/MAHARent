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
import { RouterLink } from '@angular/router';
import { textosVehiculo } from '@web/paginas/vehiculo-comun.js';
import { Aviso, TextoAviso } from '../aviso/aviso';
import { nombreCliente, textoDia, textoDuracion } from '../comun/textos-renting';
import { Contratos } from '../contratos/contratos';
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

// Lo que se puede hacer con una solicitud, con los textos de la ventana que lo confirma.
type Accion = Decision | 'contrato';
const ACCIONES = {
  aceptada: {
    titulo: '¿Aceptar la solicitud?',
    boton: 'Aceptar solicitud',
    consecuencia: 'Esta decisión no se puede deshacer.',
  },
  rechazada: {
    titulo: '¿Rechazar la solicitud?',
    boton: 'Rechazar solicitud',
    consecuencia: 'Esta decisión no se puede deshacer.',
  },
  contrato: {
    titulo: '¿Crear el contrato?',
    boton: 'Crear contrato',
    consecuencia: 'El vehículo pasará a estar ocupado y estas condiciones ya no se podrán cambiar.',
  },
};

const formatoRecibida = new Intl.DateTimeFormat('es-ES', { dateStyle: 'long', timeStyle: 'short' });

// Lo que se ve de cada solicitud.
function crearFicha(solicitud: Solicitud, conContrato: boolean) {
  const { cliente, vehiculo, estado, precioMensual } = solicitud;
  const { nombre, precio } = textosVehiculo({ ...vehiculo, precioMensual });
  // Rechazada, cancelada o ya con contrato: por esta parte no queda nada que hacer.
  const activa = estado === 'pendiente' || (estado === 'aceptada' && !conContrato);
  return {
    solicitud,
    conContrato,
    cliente: nombreCliente(cliente),
    // El correo solo hace falta mientras la solicitud sigue adelante. Después, lo enseña el contrato.
    email: activa ? cliente.email : undefined,
    vehiculo: `${nombre} (${vehiculo.matricula})`,
    // Con contrato, el precio se consulta allí.
    precio: conContrato ? undefined : `${precio}/mes`,
    duracion: textoDuracion(solicitud.duracionMeses),
    inicio: textoDia(solicitud.fechaInicioDeseada),
    recibida: formatoRecibida.format(new Date(solicitud.creadoEn)),
    estado: ESTADOS[estado],
  };
}

@Component({
  selector: 'app-lista-solicitudes',
  imports: [Aviso, RouterLink],
  templateUrl: './lista-solicitudes.html',
})
export class ListaSolicitudes {
  private readonly servicio = inject(Solicitudes);
  private readonly contratos = inject(Contratos);
  private readonly injector = inject(Injector);
  private readonly ventana = viewChild.required<ElementRef<HTMLDialogElement>>('ventana');

  // null mientras se cargan.
  private readonly solicitudes = signal<Solicitud[] | null>(null);
  // Las solicitudes que ya tienen contrato. La solicitud no lo dice: lo dice el contrato (T-11).
  private readonly conContrato = signal<ReadonlySet<string>>(new Set());
  protected readonly filtro = signal(FILTROS[0]);
  protected readonly error = signal('');
  protected readonly resultado = signal<TextoAviso | null>(null);

  // Lo que se está confirmando en la ventana: qué solicitud y qué se va a hacer con ella.
  protected readonly porConfirmar = signal<{
    ficha: ReturnType<typeof crearFicha>;
    accion: Accion;
  } | null>(null);
  protected readonly textos = ACCIONES;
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
      .map((solicitud) => crearFicha(solicitud, this.conContrato().has(solicitud.id))),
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
      const [solicitudes, contratos] = await Promise.all([
        this.servicio.listar(),
        this.contratos.listar(),
      ]);
      this.solicitudes.set(solicitudes);
      this.conContrato.set(new Set(contratos.map((contrato) => contrato.solicitudId)));
    } catch (error) {
      this.error.set((error as Error).message);
    }
  }

  // Se pide confirmación porque ninguna de las tres acciones se puede deshacer (T-11).
  protected confirmar(ficha: ReturnType<typeof crearFicha>, accion: Accion): void {
    this.porConfirmar.set({ ficha, accion });
    this.errorAlResolver.set('');
    this.ventana().nativeElement.showModal();
  }

  protected cerrar(): void {
    this.ventana().nativeElement.close();
  }

  protected async enviar(): Promise<void> {
    const pedido = this.porConfirmar();
    if (!pedido || this.enviando()) return;

    const { ficha, accion } = pedido;
    const { id } = ficha.solicitud;
    this.enviando.set(true);
    this.errorAlResolver.set('');
    try {
      if (accion === 'contrato') {
        await this.contratos.crear(id);
        this.conContrato.update((ids) => new Set(ids).add(id));
        this.resultado.set({ texto: `Contrato de ${ficha.cliente} creado.` });
      } else {
        const resuelta = await this.servicio.resolver(ficha.solicitud, accion);
        this.solicitudes.update((lista) => (lista ?? []).map((s) => (s.id === id ? resuelta : s)));
        // Si con el filtro puesto no se vería, se quita para que no parezca que ha desaparecido.
        if (!this.filtro().cumple(resuelta)) this.filtro.set(FILTROS[0]);
        this.resultado.set({ texto: `Solicitud de ${ficha.cliente} ${accion}.` });
      }
      this.cerrar();
      this.enfocar(id);
    } catch (error) {
      const { message, status } = error as Error & { status?: number };
      if (status === 409) {
        // Algo ha cambiado mientras tanto; por ejemplo, el cliente la ha cancelado o el vehículo ya
        // está ocupado. Se vuelve a pedir la lista.
        this.cerrar();
        this.resultado.set({ texto: message, fallo: true });
        await this.cargar();
        this.enfocar(id);
      } else {
        this.errorAlResolver.set(message);
      }
    } finally {
      this.enviando.set(false);
    }
  }

  // El botón pulsado desaparece al terminar: el foco pasa a la propia solicitud.
  private enfocar(id: string): void {
    afterNextRender(() => document.getElementById(id)?.focus(), { injector: this.injector });
  }
}
