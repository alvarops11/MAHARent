import { TestBed } from '@angular/core/testing';
import { Contratos } from '../contratos/contratos';
import { Cancelacion, Cancelaciones, Decision } from './cancelaciones';
import { ListaCancelaciones } from './lista-cancelaciones';

const cancelacion = (cambios: Partial<Cancelacion>): Cancelacion => ({
  id: 'x1',
  contratoId: 'c1',
  estado: 'pendiente',
  motivo: 'Me traslado.',
  creadoEn: '2026-12-20T09:00:00Z',
  fechaResolucion: null,
  ...cambios,
});

const contrato = {
  id: 'c1',
  estado: 'activo',
  fechaInicio: '2026-01-10T00:00:00Z',
  duracionMeses: 36,
  precioMensual: 449,
  vehiculo: { matricula: '0001BBB', marca: 'BMW', modelo: 'X1', anio: 2025 },
  fechaCierre: null,
  diasTranscurridos: 87,
  fechaFinPrevista: '2029-01-10T00:00:00Z',
  cliente: { nombre: 'Lucía', apellidos: 'Martín Ruiz', email: 'lucia@example.com' },
};

describe('ListaCancelaciones', () => {
  // Pinta la página con cancelaciones de mentira. Como la API, resolver() cambia la lista.
  async function abrir(lista: Cancelacion[], fallo?: Error) {
    const enviadas: [string, Decision][] = [];
    const servicio = {
      listar: async () => lista,
      resolver: async (id: string, estado: Decision) => {
        enviadas.push([id, estado]);
        if (fallo) throw fallo;
        lista = lista.map((c) => (c.id === id ? { ...c, estado } : c));
      },
    };
    TestBed.configureTestingModule({
      providers: [
        { provide: Cancelaciones, useValue: servicio },
        { provide: Contratos, useValue: { listar: async () => [contrato] } },
      ],
    });
    const pagina = TestBed.createComponent(ListaCancelaciones);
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
    const fichas = () => [...html.querySelectorAll('.activity__item')].map((f) => f.textContent);
    return { ventana, enviadas, pulsar, fichas };
  }

  it('enseña cada cancelación con los datos de su contrato, primero las pendientes', async () => {
    const { fichas } = await abrir([
      cancelacion({ id: 'x2', estado: 'rechazada', creadoEn: '2026-12-29T09:00:00Z' }),
      cancelacion({}),
    ]);
    for (const dato of ['Lucía Martín Ruiz', 'BMW X1', '87 días', 'Me traslado.', 'Pendiente']) {
      expect(fichas()[0]).toContain(dato);
    }
    expect(fichas()[1]).toContain('Rechazada');
  });

  it('no envía nada hasta que se confirma', async () => {
    const { ventana, enviadas, pulsar, fichas } = await abrir([cancelacion({})]);
    await pulsar('Aceptar la');
    expect(ventana.textContent).toContain('El contrato terminará hoy');
    expect(enviadas).toEqual([]);

    await pulsar('Aceptar cancelación');
    expect(enviadas).toEqual([['x1', 'aceptada']]);
    expect(ventana.open).toBe(false);
    expect(fichas()[0]).toContain('Aceptada');
  });

  it('si falla el envío, lo explica en la ventana y no cambia el estado', async () => {
    const { ventana, pulsar, fichas } = await abrir([cancelacion({})], new Error('Sin conexión.'));
    await pulsar('Rechazar la');
    await pulsar('Rechazar cancelación');
    expect(ventana.open).toBe(true);
    expect(ventana.textContent).toContain('Sin conexión.');
    expect(fichas()[0]).toContain('Pendiente');
  });
});
