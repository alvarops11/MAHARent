import { Injectable } from '@angular/core';
import { listarContratosCliente, listarSolicitudesCliente } from '@web/api/contratos.js';
import { solicitarCancelacion } from '@web/api/renting.js';
import { CondicionesContrato } from '../contratos/contratos';
import { Solicitud } from '../solicitudes/solicitudes';

// ENCAJE CON LA API (ALV-04, #131, y ALV-05, #132): estas interfaces dicen qué espera recibir la
// zona del cliente. Los campos son los de la T-11 (#108), con los datos de la empresa y del vehículo
// en lugar de sus identificadores. frontend/scripts/api-ejemplo.mjs ya responde así.
//
// La T-09 no tiene ruta para dos cosas:
// - Cancelar una solicitud pendiente. Está decidido que el cliente puede (T-01 y T-10): falta la ruta.
// - Consultar si la empresa ha aceptado o rechazado su cancelación (RF-20). PENDIENTE DE DECIDIR EN
//   GRUPO: cómo se le enseña.

interface Empresa {
  nombreComercial: string;
}

// Una solicitud como la recibe quien la ha hecho: sin sus propios datos y con los de la empresa.
export interface MiSolicitud extends Omit<Solicitud, 'cliente' | 'vehiculo'> {
  empresa: Empresa;
  vehiculo: { marca: string; modelo: string; anio: number };
}

export interface MiContrato extends CondicionesContrato {
  empresa: Empresa;
}

// Servicio con las solicitudes y los contratos del cliente que ha entrado.
@Injectable({ providedIn: 'root' })
export class Cuenta {
  solicitudes(): Promise<MiSolicitud[]> {
    return listarSolicitudesCliente();
  }

  contratos(): Promise<MiContrato[]> {
    return listarContratosCliente();
  }

  // 409 si el contrato no está activo o ya tiene una cancelación pendiente (T-11).
  // El motivo es opcional (T-11): vacío se envía como null.
  async pedirCancelacion(contratoId: string, motivo: string): Promise<void> {
    await solicitarCancelacion(contratoId, { motivo: motivo.trim() || null });
  }
}
