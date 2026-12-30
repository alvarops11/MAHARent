import { Injectable } from '@angular/core';
import { listarCancelaciones, resolverCancelacion } from '@web/api/renting.js';

// Una solicitud de cancelación anticipada, con los campos de la T-11 (#108). El cliente, el vehículo
// y las condiciones están en el contrato.
export interface Cancelacion {
  id: string;
  contratoId: string;
  estado: 'pendiente' | 'aceptada' | 'rechazada';
  // Lo escribe el cliente y es opcional.
  motivo: string | null;
  creadoEn: string;
  // null mientras está pendiente.
  fechaResolucion: string | null;
}

export type Decision = 'aceptada' | 'rechazada';

// Servicio con las cancelaciones que recibe la empresa.
@Injectable({ providedIn: 'root' })
export class Cancelaciones {
  listar(): Promise<Cancelacion[]> {
    return listarCancelaciones();
  }

  // Al aceptar, la API cierra también el contrato y deja libre el vehículo (T-11).
  async resolver(id: string, estado: Decision): Promise<void> {
    await resolverCancelacion(id, { estado });
  }
}
