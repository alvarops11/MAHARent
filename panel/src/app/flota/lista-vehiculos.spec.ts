import { TestBed } from '@angular/core/testing';
import { Flota, Vehiculo } from './flota';
import { ListaVehiculos } from './lista-vehiculos';

const vehiculo = (cambios: Partial<Vehiculo>): Vehiculo => ({
  id: '1',
  matricula: '0001BBB',
  marca: 'BMW',
  modelo: 'X1',
  anio: 2025,
  precioMensual: 449,
  duracionRenting: 36,
  descripcion: 'De prueba',
  disponibilidad: 'disponible',
  estadoPublicacion: 'publicado',
  ...cambios,
});

describe('ListaVehiculos', () => {
  // Pinta la página con una flota de mentira, sin llamar a la API.
  async function abrir(
    listar: () => Promise<Vehiculo[]>,
    cambiarPublicacion = async (v: Vehiculo): Promise<Vehiculo> => ({
      ...v,
      estadoPublicacion: v.estadoPublicacion === 'publicado' ? 'retirado' : 'publicado',
    }),
  ) {
    TestBed.configureTestingModule({
      providers: [{ provide: Flota, useValue: { listar, cambiarPublicacion } }],
    });
    const pagina = TestBed.createComponent(ListaVehiculos);
    await pagina.whenStable();
    return { pagina, html: pagina.nativeElement as HTMLElement };
  }

  it('enseña los datos de cada vehículo', async () => {
    const { html } = await abrir(async () => [vehiculo({})]);
    const fila = html.querySelector('tbody tr')?.textContent;
    for (const dato of ['BMW X1', '0001BBB', 'Disponible', 'Publicado', '449', '36 meses']) {
      expect(fila).toContain(dato);
    }
  });

  it('filtra por estado', async () => {
    const { pagina, html } = await abrir(async () => [
      vehiculo({}),
      vehiculo({
        id: '2',
        matricula: '0002BBB',
        disponibilidad: 'ocupado',
        estadoPublicacion: 'retirado',
      }),
    ]);
    const ocupados = [...html.querySelectorAll('button')].find((b) =>
      b.textContent?.includes('Ocupados (1)'),
    );
    ocupados?.click();
    await pagina.whenStable();

    expect(html.querySelectorAll('tbody tr').length).toBe(1);
    expect(html.querySelector('tbody')?.textContent).toContain('0002BBB');
    expect(ocupados?.getAttribute('aria-pressed')).toBe('true');
  });

  it('avisa si la flota está vacía', async () => {
    const { html } = await abrir(async () => []);
    expect(html.querySelector('table')).toBeNull();
    expect(html.querySelector('[role="status"]')?.textContent).toContain(
      'Todavía no tienes vehículos',
    );
  });

  it('si falla la carga, deja reintentar', async () => {
    let falla = true;
    const { pagina, html } = await abrir(async () => {
      if (falla) throw new Error('No se ha podido conectar');
      return [vehiculo({})];
    });
    expect(html.querySelector('[role="status"]')?.textContent).toContain(
      'No se ha podido conectar',
    );

    falla = false;
    [...html.querySelectorAll('button')]
      .find((b) => b.textContent?.includes('Reintentar'))
      ?.click();
    await pagina.whenStable();
    expect(html.querySelectorAll('tbody tr').length).toBe(1);
  });

  it('publica y retira con el mismo botón', async () => {
    const { pagina, html } = await abrir(async () => [vehiculo({ estadoPublicacion: 'borrador' })]);
    const boton = html.querySelector('button[aria-label^="Publicar"]') as HTMLButtonElement;
    boton.click();
    await pagina.whenStable();
    expect(html.querySelector('tbody')?.textContent).toContain('Publicado');
    expect(boton.getAttribute('aria-label')).toBe('Retirar BMW X1, matrícula 0001BBB');

    boton.click();
    await pagina.whenStable();
    expect(html.querySelector('tbody')?.textContent).toContain('Retirado');
  });

  it('si la API no deja publicar, avisa y no cambia el estado', async () => {
    const { pagina, html } = await abrir(
      async () => [vehiculo({ estadoPublicacion: 'borrador' })],
      async () => {
        throw new Error('No se puede publicar');
      },
    );
    (html.querySelector('button[aria-label^="Publicar"]') as HTMLButtonElement).click();
    await pagina.whenStable();
    expect(html.querySelector('.toast')?.textContent).toContain('No se puede publicar');
    expect(html.querySelector('tbody')?.textContent).toContain('Borrador');
  });
});
