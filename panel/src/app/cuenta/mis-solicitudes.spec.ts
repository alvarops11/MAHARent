import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Cuenta, MiSolicitud } from './cuenta';
import { MisSolicitudes } from './mis-solicitudes';

const solicitud = (cambios: Partial<MiSolicitud>): MiSolicitud => ({
  id: 's1',
  estado: 'pendiente',
  creadoEn: '2026-12-29T09:42:00Z',
  fechaInicioDeseada: '2027-02-01T00:00:00Z',
  duracionMeses: 36,
  precioMensual: 449,
  empresa: { nombreComercial: 'Rent Sur' },
  vehiculo: { marca: 'BMW', modelo: 'X1', anio: 2025 },
  ...cambios,
});

describe('MisSolicitudes', () => {
  // Pinta la página con solicitudes de mentira. conContrato: las que ya tienen uno.
  async function abrir(lista: MiSolicitud[], conContrato: string[] = []) {
    const servicio = {
      solicitudes: async () => lista,
      contratos: async () => conContrato.map((solicitudId) => ({ solicitudId })),
    };
    TestBed.configureTestingModule({
      providers: [provideRouter([]), { provide: Cuenta, useValue: servicio }],
    });
    const pagina = TestBed.createComponent(MisSolicitudes);
    await pagina.whenStable();
    return pagina.nativeElement as HTMLElement;
  }

  it('enseña lo pedido, a qué empresa y en qué estado está', async () => {
    const html = await abrir([solicitud({})]);
    const texto = html.querySelector('.activity__item')?.textContent;
    for (const dato of ['BMW X1', 'Rent Sur', '449', '36 meses', '1 de febrero de 2027']) {
      expect(texto).toContain(dato);
    }
    expect(texto).toContain('Pendiente');
  });

  it('pone primero las más recientes y enlaza al renting si ya tiene contrato', async () => {
    const html = await abrir(
      [
        solicitud({ id: 's2', estado: 'aceptada', creadoEn: '2026-09-21T09:00:00Z' }),
        solicitud({ id: 's1' }),
      ],
      ['s2'],
    );
    const [primera, segunda] = [...html.querySelectorAll('.activity__item')];
    expect(primera.textContent).toContain('Pendiente');
    expect(primera.querySelector('a')).toBeNull();
    expect(segunda.querySelector('a')?.getAttribute('href')).toBe('/mi-cuenta/rentings');
  });
});
