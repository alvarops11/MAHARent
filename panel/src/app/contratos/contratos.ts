import { Injectable } from '@angular/core';
import { crearContrato, listarContratosEmpresa } from '@web/api/contratos.js';
import { Cliente } from '../comun/textos-renting';

// Lo que tiene un contrato para cualquiera de las dos partes. Los campos son los de la T-11 (#108).
export interface CondicionesContrato {
  id: string;
  solicitudId: string;
  estado: 'activo' | 'finalizado' | 'cancelado';
  fechaInicio: string;
  duracionMeses: number;
  // El precio y el vehículo son copias: no cambian aunque la empresa edite después el vehículo.
  precioMensual: number;
  vehiculo: { matricula: string; marca: string; modelo: string; anio: number };
  // null mientras está activo.
  fechaCierre: string | null;
  // No se guardan: los calcula la API al responder (T-09, apartado 8.7).
  diasTranscurridos: number;
  fechaFinPrevista: string;
}

// Un contrato como lo recibe la empresa: con los datos del cliente en lugar de su identificador.
// El cliente recibe otros datos: están en cuenta/cuenta.ts.
export interface Contrato extends CondicionesContrato {
  cliente: Cliente;
}

// Servicio con los contratos de renting de la empresa.
@Injectable({ providedIn: 'root' })
export class Contratos {
  listar(): Promise<Contrato[]> {
    return listarContratosEmpresa();
  }

  // Solo se envía la solicitud: la API copia de ella las condiciones y ocupa el vehículo (T-11).
  crear(solicitudId: string): Promise<Contrato> {
    return crearContrato({ solicitudId });
  }
}
