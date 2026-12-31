import {
  afterNextRender,
  Component,
  ElementRef,
  inject,
  Injector,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { Sesion } from '../../sesion/sesion';

@Component({
  selector: 'app-cabecera',
  templateUrl: './cabecera.html',
  // Escape cierra el menú del móvil.
  host: { '(keydown.escape)': 'cerrarMenu()' },
})
export class Cabecera {
  // En la zona del cliente se añade «Mi cuenta», como en el resto de la web.
  readonly esCliente = input(false);

  private readonly sesion = inject(Sesion);
  private readonly injector = inject(Injector);
  private readonly navegacion = viewChild.required<ElementRef<HTMLElement>>('navegacion');
  private readonly botonMenu = viewChild.required<ElementRef<HTMLButtonElement>>('botonMenu');

  protected readonly menuAbierto = signal(false);
  protected readonly saliendo = signal(false);
  protected readonly errorAlSalir = signal(false);

  protected alternarMenu(): void {
    this.menuAbierto.update((abierto) => !abierto);
    if (!this.menuAbierto()) return;

    // El foco pasa al primer enlace, pero solo cuando Angular ya ha enseñado el menú.
    afterNextRender(() => this.navegacion().nativeElement.querySelector('a')?.focus(), {
      injector: this.injector,
    });
  }

  protected cerrarMenu(): void {
    if (!this.menuAbierto()) return;
    this.menuAbierto.set(false);
    this.botonMenu().nativeElement.focus();
  }

  protected async cerrarSesion(): Promise<void> {
    this.saliendo.set(true);
    try {
      await this.sesion.cerrar();
    } catch {
      this.errorAlSalir.set(true);
      this.saliendo.set(false);
    }
  }
}
