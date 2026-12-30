import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Cancelaciones } from '../cancelaciones/cancelaciones';
import { Contratos } from '../contratos/contratos';
import { Flota } from '../flota/flota';
import { Sesion } from '../sesion/sesion';
import { Solicitudes } from '../solicitudes/solicitudes';
import { Inicio } from './inicio';

describe('Inicio', () => {
  // Pinta la página con listas de mentira. Solo importa el estado de cada elemento.
  async function abrir(solicitudes: string[], cancelaciones: string[]) {
    const lista = (estados: string[]) => ({
      listar: async () => estados.map((estado) => ({ estado, estadoPublicacion: estado })),
    });
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        { provide: Sesion, useValue: { empresa: async () => ({ nombreComercial: 'Rent Sur' }) } },
        { provide: Flota, useValue: lista(['publicado', 'publicado', 'borrador']) },
        { provide: Contratos, useValue: lista(['activo', 'finalizado']) },
        { provide: Solicitudes, useValue: lista(solicitudes) },
        { provide: Cancelaciones, useValue: lista(cancelaciones) },
      ],
    });
    const pagina = TestBed.createComponent(Inicio);
    await pagina.whenStable();
    return pagina.nativeElement as HTMLElement;
  }

  it('cuenta la flota, los publicados, los contratos activos y lo pendiente', async () => {
    const html = await abrir(['pendiente', 'pendiente', 'aceptada'], ['pendiente', 'rechazada']);
    const cifras = [...html.querySelectorAll('.kpi-card__value')].map((c) => c.textContent);
    expect(cifras).toEqual(['3', '2', '1']);
    const [solicitudes, cancelaciones] = [...html.querySelectorAll('.activity__name')];
    expect(solicitudes.textContent).toMatch(/2\s*solicitudes de renting/);
    expect(cancelaciones.textContent).toMatch(/1\s*cancelación anticipada/);
  });

  it('si no hay nada pendiente, lo dice', async () => {
    const html = await abrir(['aceptada'], []);
    expect(html.textContent).toContain('No tienes nada pendiente.');
  });
});
