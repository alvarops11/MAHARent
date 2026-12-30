import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Contratos } from '../contratos/contratos';
import { ListaSolicitudes } from './lista-solicitudes';
import { Decision, Solicitud, Solicitudes } from './solicitudes';

const solicitud = (cambios: Partial<Solicitud>): Solicitud => ({
  id: 's1',
  estado: 'pendiente',
  creadoEn: '2026-12-29T09:42:00Z',
  fechaInicioDeseada: '2027-02-01T00:00:00Z',
  duracionMeses: 36,
  precioMensual: 449,
  cliente: { nombre: 'Lucía', apellidos: 'Martín Ruiz', email: 'lucia@example.com' },
  vehiculo: { matricula: '0001BBB', marca: 'BMW', modelo: 'X1', anio: 2025 },
  ...cambios,
});

describe('ListaSolicitudes', () => {
  // Pinta la página con solicitudes de mentira y apunta las decisiones que se envían.
  async function abrir(lista: Solicitud[], falla = false, conContrato: string[] = []) {
    const enviadas: [string, Decision | 'contrato'][] = [];
    const servicio = {
      listar: async () => lista,
      resolver: async (s: Solicitud, estado: Decision) => {
        enviadas.push([s.id, estado]);
        if (falla) throw new Error('No se ha podido conectar.');
        return { ...s, estado };
      },
    };
    const contratos = {
      listar: async () => conContrato.map((solicitudId) => ({ solicitudId })),
      crear: async (id: string) => enviadas.push([id, 'contrato']),
    };
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        { provide: Solicitudes, useValue: servicio },
        { provide: Contratos, useValue: contratos },
      ],
    });
    const pagina = TestBed.createComponent(ListaSolicitudes);
    const html = pagina.nativeElement as HTMLElement;
    await pagina.whenStable();
    // El navegador simulado de las pruebas no sabe abrir ni cerrar un <dialog>.
    const ventana = html.querySelector('dialog') as HTMLDialogElement;
    ventana.showModal = () => (ventana.open = true);
    ventana.close = () => (ventana.open = false);

    const pulsar = async (texto: string) => {
      const boton = [...html.querySelectorAll('button')].find((b) =>
        b.textContent?.trim().startsWith(texto),
      );
      boton?.click();
      await pagina.whenStable();
    };
    return { pagina, html, ventana, enviadas, pulsar };
  }

  it('enseña quién pide qué, con las pendientes primero', async () => {
    const { html } = await abrir([
      solicitud({ id: 's2', estado: 'rechazada', creadoEn: '2026-12-30T10:00:00Z' }),
      solicitud({}),
    ]);
    const [primera, segunda] = [...html.querySelectorAll('.activity__item')];
    for (const dato of ['Lucía Martín Ruiz', 'BMW X1', '449', '36 meses', '1 de febrero de 2027']) {
      expect(primera.textContent).toContain(dato);
    }
    expect(primera.textContent).toContain('lucia@example.com');
    // Resuelta: ni correo ni botones.
    expect(segunda.textContent).not.toContain('lucia@example.com');
    expect(segunda.querySelector('button')).toBeNull();
  });

  it('no envía nada hasta que se confirma', async () => {
    const { html, ventana, enviadas, pulsar } = await abrir([solicitud({})]);
    await pulsar('Aceptar la');
    expect(ventana.open).toBe(true);
    expect(enviadas).toEqual([]);

    await pulsar('Aceptar solicitud');
    expect(enviadas).toEqual([['s1', 'aceptada']]);
    expect(ventana.open).toBe(false);
    expect(html.querySelector('.activity__item')?.textContent).toContain('Aceptada');
  });

  it('si falla el envío, lo explica en la ventana y no cambia el estado', async () => {
    const { html, ventana, pulsar } = await abrir([solicitud({})], true);
    await pulsar('Rechazar la');
    await pulsar('Rechazar solicitud');
    expect(ventana.open).toBe(true);
    expect(ventana.textContent).toContain('No se ha podido conectar');
    expect(html.querySelector('.activity__item')?.textContent).toContain('Pendiente');
  });

  it('crea el contrato de una solicitud aceptada, una sola vez', async () => {
    const { pagina, html, ventana, enviadas, pulsar } = await abrir(
      [solicitud({ estado: 'aceptada' }), solicitud({ id: 's2', estado: 'aceptada' })],
      false,
      ['s2'],
    );
    // La segunda ya tiene contrato: no puede tener otro.
    const [primera, segunda] = [...html.querySelectorAll('.activity__item')];
    expect(segunda.querySelector('button')).toBeNull();
    expect(segunda.textContent).not.toContain('lucia@example.com');

    await pulsar('Crear contrato de');
    expect(enviadas).toEqual([]);
    ventana.querySelector<HTMLButtonElement>('.btn--dark')?.click();
    await pagina.whenStable();
    expect(enviadas).toEqual([['s1', 'contrato']]);
    expect(primera.textContent).toContain('Contrato creado');
    expect(primera.querySelector('button')).toBeNull();
  });
});
