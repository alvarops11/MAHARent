import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Cancelaciones } from '../cancelaciones/cancelaciones';
import { Contratos } from '../contratos/contratos';
import { Flota } from '../flota/flota';
import { Sesion } from '../sesion/sesion';
import { Solicitudes } from '../solicitudes/solicitudes';

// Página inicial: el resumen de la empresa. No hay una ruta de la API con estas cifras, así que se
// cuentan con las mismas listas que usan las otras páginas y siempre coinciden con ellas.
@Component({
  selector: 'app-inicio',
  imports: [RouterLink],
  templateUrl: './inicio.html',
  // Estos estilos solo se aplican aquí. La rejilla común tiene cuatro columnas y las tarjetas son tres.
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    @media (min-width: 1280px) {
      .dashboard__kpis {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }
    }
  `,
})
export class Inicio {
  private readonly sesion = inject(Sesion);
  private readonly flota = inject(Flota);
  private readonly solicitudes = inject(Solicitudes);
  private readonly contratos = inject(Contratos);
  private readonly cancelaciones = inject(Cancelaciones);

  // null mientras se carga.
  protected readonly resumen = signal<Awaited<ReturnType<typeof this.pedirResumen>> | null>(null);
  protected readonly error = signal('');

  // Lo que espera respuesta de la empresa. Vacío si no hay nada.
  protected readonly pendientes = computed(() => {
    const { solicitudes = 0, cancelaciones = 0 } = this.resumen() ?? {};
    return [
      {
        total: solicitudes,
        texto: solicitudes === 1 ? 'solicitud de renting' : 'solicitudes de renting',
        ruta: '/panel/solicitudes',
        enlace: 'Revisar solicitudes',
      },
      {
        total: cancelaciones,
        texto: cancelaciones === 1 ? 'cancelación anticipada' : 'cancelaciones anticipadas',
        ruta: '/panel/cancelaciones',
        enlace: 'Revisar cancelaciones',
      },
    ].filter(({ total }) => total > 0);
  });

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
    const [empresa, vehiculos, solicitudes, contratos, cancelaciones] = await Promise.all([
      this.sesion.empresa(),
      this.flota.listar(),
      this.solicitudes.listar(),
      this.contratos.listar(),
      this.cancelaciones.listar(),
    ]);
    return {
      nombre: empresa.nombreComercial,
      flota: vehiculos.length,
      publicados: vehiculos.filter((v) => v.estadoPublicacion === 'publicado').length,
      // Un vehículo tiene como mucho un contrato activo (T-11): contar contratos es contar vehículos.
      enRenting: contratos.filter((c) => c.estado === 'activo').length,
      solicitudes: solicitudes.filter((s) => s.estado === 'pendiente').length,
      cancelaciones: cancelaciones.filter((c) => c.estado === 'pendiente').length,
    };
  }
}
