import { TestBed } from '@angular/core/testing';
import { Contrato, Contratos } from './contratos';
import { ListaContratos } from './lista-contratos';

const contrato = (cambios: Partial<Contrato>): Contrato => ({
  id: 'c1',
  solicitudId: 's1',
  estado: 'activo',
  fechaInicio: '2026-01-10T00:00:00Z',
  duracionMeses: 36,
  precioMensual: 449,
  vehiculo: { matricula: '0001BBB', marca: 'BMW', modelo: 'X1', anio: 2025 },
  fechaCierre: null,
  diasTranscurridos: 87,
  fechaFinPrevista: '2029-01-10T00:00:00Z',
  cliente: { nombre: 'Lucía', apellidos: 'Martín Ruiz', email: 'lucia@example.com' },
  ...cambios,
});

describe('ListaContratos', () => {
  // Pinta la página con contratos de mentira y devuelve el texto de cada uno.
  async function abrir(lista: Contrato[]) {
    const servicio = { listar: async () => lista };
    TestBed.configureTestingModule({ providers: [{ provide: Contratos, useValue: servicio }] });
    const pagina = TestBed.createComponent(ListaContratos);
    await pagina.whenStable();
    const html = pagina.nativeElement as HTMLElement;
    return [...html.querySelectorAll('.activity__item')].map((ficha) => ficha.textContent);
  }

  it('enseña las condiciones y los días que manda la API', async () => {
    const [ficha] = await abrir([contrato({})]);
    for (const dato of ['Lucía Martín Ruiz', 'BMW X1', '449', '36 meses', '87 días', 'Activo']) {
      expect(ficha).toContain(dato);
    }
    expect(ficha).toContain('Fin previsto: 10 de enero de 2029');
  });

  it('si aún no ha empezado, enseña la fecha de inicio en lugar de los días', async () => {
    const [ficha] = await abrir([
      contrato({ fechaInicio: '2999-02-01T00:00:00Z', diasTranscurridos: 0 }),
    ]);
    expect(ficha).toContain('Empieza el 1 de febrero de 2999');
    expect(ficha).not.toContain('días');
  });

  it('pone primero los activos y, en los cerrados, la fecha real y sin correo', async () => {
    const [primero, segundo] = await abrir([
      contrato({
        id: 'c2',
        estado: 'cancelado',
        fechaInicio: '2026-05-01T00:00:00Z',
        fechaCierre: '2026-09-30T00:00:00Z',
      }),
      contrato({}),
    ]);
    expect(primero).toContain('Activo');
    expect(segundo).toContain('Fin: 30 de septiembre de 2026');
    expect(segundo).not.toContain('lucia@example.com');
  });
});
