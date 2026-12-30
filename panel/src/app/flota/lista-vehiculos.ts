import { Component, computed, inject, signal } from '@angular/core';
import { fotosOrdenadas, textosVehiculo } from '@web/paginas/vehiculo-comun.js';
import { Aviso, TextoAviso } from '../aviso/aviso';
import { Flota, Vehiculo } from './flota';
import { FormularioVehiculo } from './formulario-vehiculo';

// Un vehículo tiene dos estados independientes (T-11): si está libre y si está en el marketplace.
// Cada uno se ve en su etiqueta; clase es el modificador de .status en el SCSS.
const DISPONIBILIDAD = {
  disponible: { texto: 'Disponible', clase: 'status--available' },
  ocupado: { texto: 'Ocupado', clase: 'status--renting' },
};
const PUBLICACION = {
  borrador: { texto: 'Borrador', clase: 'status--draft' },
  publicado: { texto: 'Publicado', clase: 'status--published' },
  retirado: { texto: 'Retirado', clase: 'status--draft' },
  archivado: { texto: 'Archivado', clase: 'status--draft' },
};

const FILTROS = [
  { nombre: 'Todos', cumple: () => true },
  { nombre: 'Disponibles', cumple: (v: Vehiculo) => v.disponibilidad === 'disponible' },
  { nombre: 'Ocupados', cumple: (v: Vehiculo) => v.disponibilidad === 'ocupado' },
  { nombre: 'Publicados', cumple: (v: Vehiculo) => v.estadoPublicacion === 'publicado' },
];

// Lo que se ve en cada fila de la tabla.
function crearFila(vehiculo: Vehiculo) {
  // Los mismos textos que en el marketplace: nombre, precio con €, meses…
  const textos = textosVehiculo(vehiculo);
  return {
    vehiculo,
    textos,
    // Con la matrícula, un lector de pantalla distingue los botones de cada fila.
    referencia: `${textos.nombre}, matrícula ${vehiculo.matricula}`,
    publicado: vehiculo.estadoPublicacion === 'publicado',
    foto: fotosOrdenadas(vehiculo)[0]?.url,
    etiquetas: [DISPONIBILIDAD[vehiculo.disponibilidad], PUBLICACION[vehiculo.estadoPublicacion]],
  };
}

@Component({
  selector: 'app-lista-vehiculos',
  imports: [Aviso, FormularioVehiculo],
  templateUrl: './lista-vehiculos.html',
})
export class ListaVehiculos {
  private readonly flota = inject(Flota);

  // null mientras se cargan.
  private readonly vehiculos = signal<Vehiculo[] | null>(null);
  protected readonly filtro = signal(FILTROS[0]);
  protected readonly error = signal('');
  // Aviso con el resultado de la última acción.
  protected readonly resultado = signal<TextoAviso | null>(null);
  // El vehículo que se está publicando o retirando, para no enviar dos veces lo mismo.
  protected readonly enCurso = signal('');

  // computed: un valor que se calcula a partir de otros. Si cambian los vehículos o el filtro,
  // Angular vuelve a calcular las filas y actualiza la tabla.
  protected readonly filas = computed(() =>
    (this.vehiculos() ?? []).filter(this.filtro().cumple).map(crearFila),
  );
  protected readonly pestanas = computed(() =>
    FILTROS.map((filtro) => ({
      filtro,
      total: (this.vehiculos() ?? []).filter(filtro.cumple).length,
    })),
  );

  // Hasta tener la lista no se puede crear: el vehículo nuevo se añade a ella.
  protected readonly listaCargada = computed(() => this.vehiculos() !== null);

  // El aviso que se lee en lugar de la tabla. Vacío si hay filas que enseñar.
  protected readonly aviso = computed(() => {
    if (this.error()) return this.error();
    if (!this.vehiculos()) return 'Cargando vehículos…';
    if (this.vehiculos()?.length === 0) return 'Todavía no tienes vehículos en tu flota.';
    return this.filas().length === 0 ? 'No tienes vehículos en este estado.' : '';
  });

  constructor() {
    this.cargar();
  }

  protected async cargar(): Promise<void> {
    this.error.set('');
    try {
      this.vehiculos.set(await this.flota.listar());
    } catch (error) {
      this.error.set((error as Error).message);
    }
  }

  protected async cambiarPublicacion(vehiculo: Vehiculo): Promise<void> {
    if (this.enCurso()) return;

    this.enCurso.set(vehiculo.id);
    try {
      const cambiado = await this.flota.cambiarPublicacion(vehiculo);
      const publicado = cambiado.estadoPublicacion === 'publicado';
      this.ponerEnLaLista(
        cambiado,
        publicado ? 'publicado en el marketplace' : 'retirado del marketplace',
      );
    } catch (error) {
      this.resultado.set({ texto: (error as Error).message, fallo: true });
    } finally {
      this.enCurso.set('');
    }
  }

  // El formulario avisa cuando la API ya ha guardado el vehículo.
  protected alGuardar(guardado: Vehiculo): void {
    const esNuevo = !this.vehiculos()?.some((v) => v.id === guardado.id);
    this.ponerEnLaLista(guardado, esNuevo ? 'añadido a la flota' : 'actualizado');
  }

  // Cambia el vehículo en la lista, o lo añade si no estaba, y avisa de lo que ha pasado.
  private ponerEnLaLista(guardado: Vehiculo, accion: string): void {
    const actuales = this.vehiculos() ?? [];
    this.vehiculos.set(
      actuales.some((v) => v.id === guardado.id)
        ? actuales.map((v) => (v.id === guardado.id ? guardado : v))
        : [guardado, ...actuales],
    );
    // Si con el filtro puesto no se vería, se quita para que no parezca que ha desaparecido.
    if (!this.filtro().cumple(guardado)) this.filtro.set(FILTROS[0]);
    this.resultado.set({
      texto: `${guardado.marca} ${guardado.modelo} (${guardado.matricula}) ${accion}.`,
    });
  }
}
