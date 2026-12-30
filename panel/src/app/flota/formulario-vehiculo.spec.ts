import { TestBed } from '@angular/core/testing';
import { DatosVehiculo, Flota, Vehiculo } from './flota';
import { FormularioVehiculo } from './formulario-vehiculo';

const COCHE: Vehiculo = {
  id: '1',
  matricula: '0001BBB',
  marca: 'BMW',
  modelo: 'X1',
  anio: 2025,
  precioMensual: 449,
  duracionRenting: 36,
  disponibilidad: 'disponible',
  descripcion: 'De prueba',
  estadoPublicacion: 'publicado',
};

describe('FormularioVehiculo', () => {
  // Abre la ventana con un servicio de mentira y apunta lo que se le pide guardar.
  async function abrir(vehiculo: Vehiculo | null, guardar = async () => COCHE) {
    const peticiones: { datos: DatosVehiculo; id?: string }[] = [];
    const flota = {
      guardar: (datos: DatosVehiculo, id?: string) => {
        peticiones.push({ datos, id });
        return guardar();
      },
    };
    TestBed.configureTestingModule({ providers: [{ provide: Flota, useValue: flota }] });
    const pagina = TestBed.createComponent(FormularioVehiculo);
    const html = pagina.nativeElement as HTMLElement;
    // El navegador simulado de las pruebas no sabe abrir ni cerrar un <dialog>.
    const ventana = html.querySelector('dialog') as HTMLDialogElement;
    ventana.showModal = () => (ventana.open = true);
    ventana.close = () => (ventana.open = false);
    pagina.componentInstance.abrir(vehiculo);
    await pagina.whenStable();

    const escribir = (campo: string, valor: string) => {
      const control = html.querySelector(`#vehiculo-${campo}`) as HTMLInputElement;
      control.value = valor;
      control.dispatchEvent(new Event('input'));
    };
    const enviar = async () => {
      html.querySelector('form')?.dispatchEvent(new Event('submit'));
      await pagina.whenStable();
    };
    const error = (campo: string) =>
      html.querySelector(`#vehiculo-${campo}-error`)?.textContent?.trim();
    return { html, ventana, peticiones, escribir, enviar, error };
  }

  it('no envía un formulario vacío y marca los campos', async () => {
    const { peticiones, enviar, error } = await abrir(null);
    expect(error('marca')).toBe('');
    await enviar();
    expect(peticiones.length).toBe(0);
    expect(error('marca')).toContain('La marca debe tener');
    expect(error('precioMensual')).toContain('mayor que 0');
  });

  it('edita un vehículo y envía los números como números', async () => {
    const { ventana, peticiones, escribir, enviar } = await abrir(COCHE);
    escribir('precioMensual', '399.5');
    escribir('matricula', '0001 bbb');
    await enviar();
    expect(peticiones[0].id).toBe('1');
    expect(peticiones[0].datos.precioMensual).toBe(399.5);
    expect(peticiones[0].datos.matricula).toBe('0001BBB');
    // Lo que decide la API no se envía.
    expect(peticiones[0].datos).not.toHaveProperty('estadoPublicacion');
    expect(ventana.open).toBe(false);
  });

  it('enseña el error de la API en su campo y no cierra la ventana', async () => {
    const { html, ventana, enviar, error } = await abrir(COCHE, () =>
      Promise.reject({
        message: 'Revisa los campos marcados.',
        details: [{ field: 'anio', message: 'Año no válido.' }],
      }),
    );
    await enviar();
    expect(ventana.open).toBe(true);
    expect(error('anio')).toBe('Año no válido.');
    expect(html.querySelector('[role="alert"]')?.textContent).toContain('Revisa los campos');
  });
});
