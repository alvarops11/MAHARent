import { Component, model } from '@angular/core';

export interface TextoAviso {
  texto: string;
  fallo?: boolean;
}

// Aviso que sale abajo a la derecha con el resultado de una acción.
// model(): la página le pasa el aviso con [(aviso)] y, al cerrarlo, le llega que ya es null.
@Component({
  selector: 'app-aviso',
  templateUrl: './aviso.html',
})
export class Aviso {
  readonly aviso = model.required<TextoAviso | null>();
}
