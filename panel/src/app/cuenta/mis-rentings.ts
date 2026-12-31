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
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Aviso, TextoAviso } from '../aviso/aviso';
import { textosContrato } from '../contratos/ficha-contrato';
import { Cuenta, MiContrato } from './cuenta';

// Lo que se ve de cada contrato: lo mismo que en el panel, con la empresa en lugar del cliente.
function crearFicha(contrato: MiContrato, pedida: boolean) {
  return {
    ...textosContrato(contrato),
    empresa: contrato.empresa.nombreComercial,
    // Solo se puede cancelar un contrato activo (RF-20).
    cancelable: contrato.estado === 'activo' && !pedida,
    pedida,
  };
}

// «Mis rentings»: condiciones, días transcurridos y cancelación anticipada.
@Component({
  selector: 'app-mis-rentings',
  imports: [Aviso, ReactiveFormsModule],
  templateUrl: './mis-rentings.html',
})
export class MisRentings {
  private readonly cuenta = inject(Cuenta);
  private readonly injector = inject(Injector);
  private readonly ventana = viewChild.required<ElementRef<HTMLDialogElement>>('ventana');

  // null mientras se cargan.
  private readonly contratos = signal<MiContrato[] | null>(null);
  // Los contratos con la cancelación pedida en esta visita. Al recargar se olvida, porque la API aún
  // no dice al cliente si ya la ha pedido (cuenta.ts). Si la repite, responde 409.
  private readonly pedidas = signal<ReadonlySet<string>>(new Set());
  protected readonly error = signal('');
  protected readonly resultado = signal<TextoAviso | null>(null);

  // El contrato que se quiere cancelar, mientras la ventana está abierta.
  protected readonly porCancelar = signal<ReturnType<typeof crearFicha> | null>(null);
  protected readonly motivo = new FormControl('', { nonNullable: true });
  protected readonly errorAlPedir = signal('');
  protected readonly enviando = signal(false);

  // Primero los activos. Dentro de cada grupo, los que han empezado más tarde.
  protected readonly fichas = computed(() =>
    [...(this.contratos() ?? [])]
      .sort(
        (a, b) =>
          Number(b.estado === 'activo') - Number(a.estado === 'activo') ||
          b.fechaInicio.localeCompare(a.fechaInicio),
      )
      .map((contrato) => crearFicha(contrato, this.pedidas().has(contrato.id))),
  );

  // El aviso que se lee en lugar de la lista. Vacío si hay contratos que enseñar.
  protected readonly aviso = computed(() => {
    if (this.error()) return this.error();
    if (!this.contratos()) return 'Cargando tus rentings…';
    return this.fichas().length === 0
      ? 'Todavía no tienes rentings. Empiezan cuando la empresa crea el contrato de una solicitud aceptada.'
      : '';
  });

  constructor() {
    this.cargar();
  }

  protected async cargar(): Promise<void> {
    this.error.set('');
    try {
      this.contratos.set(await this.cuenta.contratos());
    } catch (error) {
      this.error.set((error as Error).message);
    }
  }

  protected abrir(ficha: ReturnType<typeof crearFicha>): void {
    this.porCancelar.set(ficha);
    this.motivo.reset();
    this.errorAlPedir.set('');
    this.ventana().nativeElement.showModal();
  }

  protected cerrar(): void {
    this.ventana().nativeElement.close();
  }

  protected async pedir(): Promise<void> {
    const ficha = this.porCancelar();
    if (!ficha || this.enviando()) return;

    this.enviando.set(true);
    this.errorAlPedir.set('');
    try {
      await this.cuenta.pedirCancelacion(ficha.id, this.motivo.value);
      this.pedidas.update((ids) => new Set(ids).add(ficha.id));
      this.resultado.set({ texto: `Has pedido cancelar el contrato del ${ficha.vehiculo}.` });
      this.terminar(ficha.id);
    } catch (error) {
      const { message, status } = error as Error & { status?: number };
      if (status === 409) {
        // El contrato ya no está activo o ya tenía una petición pendiente.
        this.resultado.set({ texto: message, fallo: true });
        await this.cargar();
        this.terminar(ficha.id);
      } else {
        // La ventana sigue abierta: no se pierde el motivo escrito.
        this.errorAlPedir.set(message);
      }
    } finally {
      this.enviando.set(false);
    }
  }

  // El botón pulsado puede desaparecer: el foco pasa al propio contrato.
  private terminar(id: string): void {
    this.cerrar();
    afterNextRender(() => document.getElementById(id)?.focus(), { injector: this.injector });
  }
}
