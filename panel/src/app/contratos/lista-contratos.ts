import { Component, computed, inject, signal } from '@angular/core';
import { Contrato, Contratos } from './contratos';
import { crearFichaContrato } from './ficha-contrato';

const FILTROS = [
  { nombre: 'Todos', cumple: () => true },
  { nombre: 'Activos', cumple: (c: Contrato) => c.estado === 'activo' },
  { nombre: 'Finalizados', cumple: (c: Contrato) => c.estado === 'finalizado' },
  { nombre: 'Cancelados', cumple: (c: Contrato) => c.estado === 'cancelado' },
];

@Component({
  selector: 'app-lista-contratos',
  templateUrl: './lista-contratos.html',
})
export class ListaContratos {
  private readonly servicio = inject(Contratos);

  // null mientras se cargan.
  private readonly contratos = signal<Contrato[] | null>(null);
  protected readonly filtro = signal(FILTROS[0]);
  protected readonly error = signal('');

  // Primero los activos. Dentro de cada grupo, los que han empezado más tarde.
  protected readonly fichas = computed(() =>
    (this.contratos() ?? [])
      .filter(this.filtro().cumple)
      .sort(
        (a, b) =>
          Number(b.estado === 'activo') - Number(a.estado === 'activo') ||
          b.fechaInicio.localeCompare(a.fechaInicio),
      )
      .map(crearFichaContrato),
  );
  protected readonly pestanas = computed(() =>
    FILTROS.map((filtro) => ({
      filtro,
      total: (this.contratos() ?? []).filter(filtro.cumple).length,
    })),
  );

  // El aviso que se lee en lugar de la lista. Vacío si hay contratos que enseñar.
  protected readonly aviso = computed(() => {
    if (this.error()) return this.error();
    if (!this.contratos()) return 'Cargando contratos…';
    if (this.contratos()?.length === 0) {
      return 'Todavía no tienes contratos. Se crean desde una solicitud aceptada.';
    }
    return this.fichas().length === 0 ? 'No tienes contratos en este estado.' : '';
  });

  constructor() {
    this.cargar();
  }

  protected async cargar(): Promise<void> {
    this.error.set('');
    try {
      this.contratos.set(await this.servicio.listar());
    } catch (error) {
      this.error.set((error as Error).message);
    }
  }
}
