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
import { Aviso, TextoAviso } from '../aviso/aviso';
import { Contrato, Contratos } from '../contratos/contratos';
import { crearFichaContrato } from '../contratos/ficha-contrato';
import { Cancelacion, Cancelaciones, Decision } from './cancelaciones';

// Cómo se ve cada estado; clase es un modificador de .badge o de .status en el SCSS.
const ESTADOS = {
  pendiente: { texto: 'Pendiente', clase: 'badge--warning' },
  aceptada: { texto: 'Aceptada', clase: 'status status--renting' },
  rechazada: { texto: 'Rechazada', clase: 'status status--draft' },
};

const FILTROS = [
  { nombre: 'Todas', cumple: () => true },
  { nombre: 'Pendientes', cumple: (c: Cancelacion) => c.estado === 'pendiente' },
  { nombre: 'Aceptadas', cumple: (c: Cancelacion) => c.estado === 'aceptada' },
  { nombre: 'Rechazadas', cumple: (c: Cancelacion) => c.estado === 'rechazada' },
];

const formatoMomento = new Intl.DateTimeFormat('es-ES', { dateStyle: 'long', timeStyle: 'short' });

// Lo que se ve de cada cancelación, junto a los datos de su contrato.
function crearFicha(cancelacion: Cancelacion, contrato: Contrato) {
  const { id, estado, motivo, creadoEn, fechaResolucion } = cancelacion;
  return {
    id,
    pendiente: estado === 'pendiente',
    estado: ESTADOS[estado],
    motivo: motivo || 'El cliente no ha indicado el motivo.',
    recibida: `Recibida el ${formatoMomento.format(new Date(creadoEn))}`,
    resuelta: fechaResolucion && `Resuelta el ${formatoMomento.format(new Date(fechaResolucion))}`,
    contrato: crearFichaContrato(contrato),
  };
}

@Component({
  selector: 'app-lista-cancelaciones',
  imports: [Aviso],
  templateUrl: './lista-cancelaciones.html',
})
export class ListaCancelaciones {
  private readonly servicio = inject(Cancelaciones);
  private readonly contratos = inject(Contratos);
  private readonly injector = inject(Injector);
  private readonly ventana = viewChild.required<ElementRef<HTMLDialogElement>>('ventana');

  // Cada cancelación con su contrato. null mientras se cargan.
  private readonly cancelaciones = signal<
    { cancelacion: Cancelacion; contrato: Contrato }[] | null
  >(null);
  protected readonly filtro = signal(FILTROS[0]);
  protected readonly error = signal('');
  protected readonly resultado = signal<TextoAviso | null>(null);

  // Lo que se está confirmando en la ventana: qué cancelación y si se acepta o se rechaza.
  protected readonly porConfirmar = signal<{
    ficha: ReturnType<typeof crearFicha>;
    decision: Decision;
  } | null>(null);
  protected readonly errorAlResolver = signal('');
  protected readonly enviando = signal(false);

  // Primero las pendientes, que esperan respuesta. Dentro de cada grupo, las más recientes.
  protected readonly fichas = computed(() =>
    (this.cancelaciones() ?? [])
      .filter(({ cancelacion }) => this.filtro().cumple(cancelacion))
      .sort(
        ({ cancelacion: a }, { cancelacion: b }) =>
          Number(b.estado === 'pendiente') - Number(a.estado === 'pendiente') ||
          b.creadoEn.localeCompare(a.creadoEn),
      )
      .map(({ cancelacion, contrato }) => crearFicha(cancelacion, contrato)),
  );
  protected readonly pestanas = computed(() =>
    FILTROS.map((filtro) => ({
      filtro,
      total: (this.cancelaciones() ?? []).filter((c) => filtro.cumple(c.cancelacion)).length,
    })),
  );

  // El aviso que se lee en lugar de la lista. Vacío si hay cancelaciones que enseñar.
  protected readonly aviso = computed(() => {
    if (this.error()) return this.error();
    if (!this.cancelaciones()) return 'Cargando cancelaciones…';
    if (this.cancelaciones()?.length === 0) return 'Ningún cliente ha pedido cancelar un contrato.';
    return this.fichas().length === 0 ? 'No tienes cancelaciones en este estado.' : '';
  });

  constructor() {
    this.cargar();
  }

  protected async cargar(): Promise<void> {
    this.error.set('');
    try {
      const [cancelaciones, contratos] = await Promise.all([
        this.servicio.listar(),
        this.contratos.listar(),
      ]);
      const porId = new Map(contratos.map((contrato) => [contrato.id, contrato]));
      this.cancelaciones.set(
        cancelaciones.flatMap((cancelacion) => {
          const contrato = porId.get(cancelacion.contratoId);
          return contrato ? [{ cancelacion, contrato }] : [];
        }),
      );
    } catch (error) {
      this.error.set((error as Error).message);
    }
  }

  // Se pide confirmación porque un contrato cancelado no puede volver a estar activo (T-11).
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
      await this.servicio.resolver(ficha.id, decision);
      this.resultado.set({ texto: `Cancelación de ${ficha.contrato.cliente} ${decision}.` });
    } catch (error) {
      const { message, status } = error as Error & { status?: number };
      if (status !== 409) {
        this.errorAlResolver.set(message);
        return;
      }
      // Ya no estaba pendiente; por ejemplo, se ha resuelto en otra pestaña.
      this.resultado.set({ texto: message, fallo: true });
    } finally {
      this.enviando.set(false);
    }

    // También ha cambiado el contrato: se vuelve a pedir todo. Se quita el filtro para que la
    // cancelación no desaparezca, y el foco pasa a ella porque sus botones ya no están.
    this.cerrar();
    await this.cargar();
    this.filtro.set(FILTROS[0]);
    afterNextRender(() => document.getElementById(ficha.id)?.focus(), { injector: this.injector });
  }
}
