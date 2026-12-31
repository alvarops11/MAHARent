import { NgTemplateOutlet } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Cabecera } from './cabecera/cabecera';
import { MI_CUENTA, Zona } from './zonas';

// Lo que se repite en todas las páginas privadas: cabecera y menú lateral. Sirve para el panel de
// empresa y para la zona del cliente. Cada página se pinta en el <router-outlet> de marco.html.
@Component({
  selector: 'app-marco',
  imports: [Cabecera, NgTemplateOutlet, RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './marco.html',
})
export class Marco {
  // La pone la ruta (data, en app.routes.ts).
  protected readonly zona = inject(ActivatedRoute).snapshot.data['zona'] as Zona;
  protected readonly esCliente = this.zona === MI_CUENTA;
  private primeraPagina = true;

  // Al cambiar de página no se recarga nada: sin mover el foco, un lector de pantalla no se entera.
  protected alCambiarDePagina(contenido: HTMLElement): void {
    if (!this.primeraPagina) contenido.focus();
    this.primeraPagina = false;
  }
}
