import { Component, computed, inject, signal } from '@angular/core';
import { textosVehiculo } from '@web/paginas/vehiculo-comun.js';
import { nombreCliente, textoDia, textoDuracion } from '../comun/textos-renting';
import { Contrato, Contratos } from './contratos';

// Cómo se ve cada estado; clase es un modificador de .status en el SCSS.
const ESTADOS = {
  activo: { texto: 'Activo', clase: 'status--renting' },
  finalizado: { texto: 'Finalizado', clase: 'status--draft' },
  cancelado: { texto: 'Cancelado', clase: 'status--draft' },
};

const FILTROS = [
  { nombre: 'Todos', cumple: () => true },
  { nombre: 'Activos', cumple: (c: Contrato) => c.estado === 'activo' },
  { nombre: 'Finalizados', cumple: (c: Contrato) => c.estado === 'finalizado' },
  { nombre: 'Cancelados', cumple: (c: Contrato) => c.estado === 'cancelado' },
];

// Lo que se ve de cada contrato.
function crearFicha(contrato: Contrato) {
  const { cliente, vehiculo, estado, precioMensual, fechaInicio, fechaCierre } = contrato;
  const { nombre, precio } = textosVehiculo({ ...vehiculo, precioMensual });
  // Un contrato puede estar activo y no haber empezado todavía.
  const sinEmpezar = estado === 'activo' && new Date(fechaInicio) > new Date();
  // Los días los cuenta la API.
  const dias = contrato.diasTranscurridos === 1 ? '1 día' : `${contrato.diasTranscurridos} días`;
  return {
    id: contrato.id,
    cliente: nombreCliente(cliente),
    // Como en las solicitudes: el correo solo hace falta mientras el renting sigue en marcha.
    email: estado === 'activo' ? cliente.email : undefined,
    vehiculo: `${nombre} (${vehiculo.matricula})`,
    precio: `${precio}/mes`,
    duracion: textoDuracion(contrato.duracionMeses),
    seguimiento: sinEmpezar ? `Empieza el ${textoDia(fechaInicio)}` : `${dias} de renting`,
    inicio: sinEmpezar ? undefined : `Inicio: ${textoDia(fechaInicio)}`,
    fin: fechaCierre
      ? `Fin: ${textoDia(fechaCierre)}`
      : `Fin previsto: ${textoDia(contrato.fechaFinPrevista)}`,
    estado: ESTADOS[estado],
  };
}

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
      .map(crearFicha),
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
