import { Injectable } from '@angular/core';
import { listarSolicitudesEmpresa, resolverSolicitud } from '@web/api/contratos.js';
import { Cliente } from '../comun/textos-renting';

// Una solicitud como la recibe la empresa. Los campos son los de la T-11 (#108), con los datos del
// cliente y del vehículo en lugar de sus identificadores.
export interface Solicitud {
  id: string;
  estado: 'pendiente' | 'aceptada' | 'rechazada' | 'cancelada';
  creadoEn: string;
  fechaInicioDeseada: string;
  duracionMeses: number;
  // El precio que vio el cliente al pedirlo. Es el que se copia en el contrato.
  precioMensual: number;
  cliente: Cliente;
  vehiculo: {
    matricula: string;
    marca: string;
    modelo: string;
    anio: number;
  };
}

export type Decision = 'aceptada' | 'rechazada';

// Servicio con las solicitudes de renting que recibe la empresa.
@Injectable({ providedIn: 'root' })
export class Solicitudes {
  listar(): Promise<Solicitud[]> {
    return listarSolicitudesEmpresa();
  }

  async resolver(solicitud: Solicitud, estado: Decision): Promise<Solicitud> {
    await resolverSolicitud(solicitud.id, { estado });
    return { ...solicitud, estado };
  }
}
