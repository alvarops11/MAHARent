import { TestBed } from '@angular/core/testing';
import { Cuenta, MiContrato } from './cuenta';
import { MisRentings } from './mis-rentings';

const contrato = (cambios: Partial<MiContrato>): MiContrato => ({
  id: 'c1',
  solicitudId: 's1',
  estado: 'activo',
  fechaInicio: '2026-10-05T00:00:00Z',
  duracionMeses: 36,
  precioMensual: 449,
  vehiculo: { matricula: '0001BBB', marca: 'BMW', modelo: 'X1', anio: 2025 },
  fechaCierre: null,
  diasTranscurridos: 87,
  fechaFinPrevista: '2029-10-05T00:00:00Z',
  empresa: { nombreComercial: 'Rent Sur' },
  ...cambios,
});

describe('MisRentings', () => {
  // Pinta la página con contratos de mentira y apunta las cancelaciones que se piden.
  async function abrir(lista: MiContrato[], falla = false) {
    const pedidas: [string, string][] = [];
    const servicio = {
      contratos: async () => lista,
      pedirCancelacion: async (id: string, motivo: string) => {
        if (falla) throw new Error('No se ha podido conectar.');
        pedidas.push([id, motivo]);
      },
    };
    TestBed.configureTestingModule({ providers: [{ provide: Cuenta, useValue: servicio }] });
    const pagina = TestBed.createComponent(MisRentings);
    const html = pagina.nativeElement as HTMLElement;
    await pagina.whenStable();
    // El navegador simulado de las pruebas no sabe abrir ni cerrar un <dialog>.
    const ventana = html.querySelector('dialog') as HTMLDialogElement;
    ventana.showModal = () => (ventana.open = true);
    ventana.close = () => (ventana.open = false);

    const pulsar = async (selector: string) => {
      html.querySelector<HTMLButtonElement>(selector)?.click();
      await pagina.whenStable();
    };
    const escribir = (texto: string) => {
      const motivo = html.querySelector('textarea') as HTMLTextAreaElement;
      motivo.value = texto;
      motivo.dispatchEvent(new Event('input'));
    };
    return { html, ventana, pedidas, pulsar, escribir };
  }

  it('enseña las condiciones, la empresa y los días que manda la API', async () => {
    const { html } = await abrir([contrato({})]);
    const texto = html.querySelector('.activity__item')?.textContent;
    for (const dato of ['BMW X1', 'Rent Sur', '449', '36 meses', '87 días', 'Activo']) {
      expect(texto).toContain(dato);
    }
  });

  it('solo deja pedir la cancelación de un contrato activo', async () => {
    const { html } = await abrir([contrato({}), contrato({ id: 'cerrado', estado: 'cancelado' })]);
    expect(html.querySelector('#c1 button')).not.toBeNull();
    expect(html.querySelector('#cerrado button')).toBeNull();
  });

  it('envía la petición con su motivo y no deja pedirla otra vez', async () => {
    const { html, ventana, pedidas, pulsar, escribir } = await abrir([contrato({})]);
    await pulsar('.activity__button');
    expect(pedidas).toEqual([]);
    escribir('Me mudo.');
    await pulsar('dialog .btn--dark');
    expect(pedidas).toEqual([['c1', 'Me mudo.']]);
    expect(ventana.open).toBe(false);
    expect(html.querySelector('.activity__item')?.textContent).toContain(
      'Has pedido la cancelación',
    );
    expect(html.querySelector('.activity__button')).toBeNull();
  });

  it('si falla el envío, conserva el motivo escrito', async () => {
    const { html, ventana, pulsar, escribir } = await abrir([contrato({})], true);
    await pulsar('.activity__button');
    escribir('Me mudo.');
    await pulsar('dialog .btn--dark');
    expect(ventana.open).toBe(true);
    expect(ventana.textContent).toContain('No se ha podido conectar');
    expect(html.querySelector('textarea')?.value).toBe('Me mudo.');
  });
});
