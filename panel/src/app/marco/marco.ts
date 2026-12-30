import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Cabecera } from './cabecera/cabecera';

// Lo que se repite en todas las páginas del panel: cabecera y menú lateral.
// Cada página se pinta en el <router-outlet> de marco.html.
@Component({
  selector: 'app-marco',
  imports: [Cabecera, RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './marco.html',
})
export class Marco {
  private primeraPagina = true;

  // Al cambiar de página no se recarga nada: sin mover el foco, un lector de pantalla no se entera.
  protected alCambiarDePagina(contenido: HTMLElement): void {
    if (!this.primeraPagina) contenido.focus();
    this.primeraPagina = false;
  }
}
