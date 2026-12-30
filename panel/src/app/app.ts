import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

// Componente principal. <router-outlet> es el hueco donde Angular pone la página de cada ruta.
@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: `
    @if (!paginaLista()) {
      <p class="main dashboard__notice" role="status">Comprobando la sesión…</p>
    }
    <router-outlet (activate)="paginaLista.set(true)" />
  `,
})
export class App {
  // signal: un valor que Angular vigila. Cuando cambia, actualiza la parte de la página que lo usa.
  protected readonly paginaLista = signal(false);
}
