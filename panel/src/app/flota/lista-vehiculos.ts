import { Component, computed, inject, signal } from '@angular/core';
import { fotosOrdenadas, textosVehiculo } from '@web/paginas/vehiculo-comun.js';
import { Flota, Vehiculo } from './flota';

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
  return {
    id: vehiculo.id,
    matricula: vehiculo.matricula,
    // Los mismos textos que en el marketplace: nombre, precio con €, meses…
    textos: textosVehiculo(vehiculo),
    foto: fotosOrdenadas(vehiculo)[0]?.url,
    etiquetas: [DISPONIBILIDAD[vehiculo.disponibilidad], PUBLICACION[vehiculo.estadoPublicacion]],
  };
}

@Component({
  selector: 'app-lista-vehiculos',
  templateUrl: './lista-vehiculos.html',
})
export class ListaVehiculos {
  private readonly flota = inject(Flota);

  // null mientras se cargan.
  private readonly vehiculos = signal<Vehiculo[] | null>(null);
  protected readonly filtro = signal(FILTROS[0]);
  protected readonly error = signal('');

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
}
