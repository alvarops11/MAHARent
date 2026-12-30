import { Component } from '@angular/core';

// Se ve si la API no responde al comprobar la sesión.
@Component({
  selector: 'app-sin-conexion',
  template: `
    <main class="main dashboard__notice">
      <h1 class="dashboard__title">No se ha podido abrir el panel</h1>
      <p role="alert">
        El servidor no responde. Revisa tu conexión e inténtalo de nuevo.
      </p>
      <p>
        <button class="btn btn--dark" type="button" (click)="reintentar()">
          Reintentar
        </button>
      </p>
    </main>
  `,
})
export class SinConexion {
  protected reintentar(): void {
    window.location.reload();
  }
}
