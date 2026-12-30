import { Component, inject, signal } from '@angular/core';
import { Empresa, Sesion } from '../sesion/sesion';

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.html',
})
export class Inicio {
  private readonly sesion = inject(Sesion);

  protected readonly empresa = signal<Empresa | null>(null);
  protected readonly error = signal('');

  constructor() {
    this.cargar();
  }

  protected async cargar(): Promise<void> {
    this.error.set('');
    try {
      this.empresa.set(await this.sesion.empresa());
    } catch (error) {
      this.error.set((error as Error).message);
    }
  }
}
