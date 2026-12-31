import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Sesion } from '../sesion/sesion';
import { Cuenta } from './cuenta';
import { ResumenCuenta } from './resumen-cuenta';

describe('ResumenCuenta', () => {
  // Pinta la página con listas de mentira. Solo importa el estado de cada elemento.
  async function abrir(solicitudes: string[], contratos: string[]) {
    const lista = (estados: string[]) => async () => estados.map((estado) => ({ estado }));
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        { provide: Sesion, useValue: { usuario: async () => ({ nombre: 'Lucía' }) } },
        {
          provide: Cuenta,
          useValue: { solicitudes: lista(solicitudes), contratos: lista(contratos) },
        },
      ],
    });
    const pagina = TestBed.createComponent(ResumenCuenta);
    await pagina.whenStable();
    return pagina.nativeElement as HTMLElement;
  }

  it('cuenta las solicitudes pendientes y los contratos activos', async () => {
    const html = await abrir(['pendiente', 'aceptada'], ['activo', 'activo', 'cancelado']);
    const cifras = [...html.querySelectorAll('.kpi-card__value')].map((c) => c.textContent);
    expect(cifras).toEqual(['1', '2']);
    expect(html.textContent).toContain('Hola, Lucía');
  });

  it('a un cliente nuevo le explica cómo empezar', async () => {
    const html = await abrir([], []);
    expect(html.querySelector('a[href="/marketplace"]')).not.toBeNull();
  });
});
