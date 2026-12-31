import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Sesion } from '../sesion/sesion';
import { Cuenta } from './cuenta';

// «Mi cuenta»: el resumen del cliente. Como en el panel, las cifras se cuentan con las mismas listas
// que enseñan las otras páginas.
@Component({
  selector: 'app-resumen-cuenta',
  imports: [RouterLink],
  templateUrl: './resumen-cuenta.html',
  // La rejilla común tiene cuatro columnas y aquí hay dos tarjetas.
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    @media (min-width: 1280px) {
      .dashboard__kpis {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }
  `,
})
export class ResumenCuenta {
  private readonly sesion = inject(Sesion);
  private readonly cuenta = inject(Cuenta);

  // null mientras se carga.
  protected readonly resumen = signal<Awaited<ReturnType<typeof this.pedirResumen>> | null>(null);
  protected readonly error = signal('');

  constructor() {
    this.cargar();
  }

  protected async cargar(): Promise<void> {
    this.error.set('');
    try {
      this.resumen.set(await this.pedirResumen());
    } catch (error) {
      this.error.set((error as Error).message);
    }
  }

  private async pedirResumen() {
    const [usuario, solicitudes, contratos] = await Promise.all([
      this.sesion.usuario(),
      this.cuenta.solicitudes(),
      this.cuenta.contratos(),
    ]);
    return {
      // El nombre es opcional en la T-11.
      saludo: usuario?.nombre ? `Hola, ${usuario.nombre}` : 'Hola',
      cifras: [
        {
          texto: 'Solicitudes pendientes',
          total: solicitudes.filter((s) => s.estado === 'pendiente').length,
          icono: 'assignment',
          ruta: '/mi-cuenta/solicitudes',
          enlace: 'Ver mis solicitudes',
        },
        {
          texto: 'Rentings activos',
          total: contratos.filter((c) => c.estado === 'activo').length,
          icono: 'vpn-key',
          ruta: '/mi-cuenta/rentings',
          enlace: 'Ver mis rentings',
        },
      ],
      sinNada: solicitudes.length === 0 && contratos.length === 0,
    };
  }
}
