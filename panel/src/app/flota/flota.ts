import { Injectable } from '@angular/core';
import { listarFlota } from '@web/api/vehiculos.js';

// Los campos de la T-11 (#108) que usa el panel.
export interface Vehiculo {
  id: string;
  matricula: string;
  marca: string;
  modelo: string;
  anio: number;
  precioMensual: number;
  duracionRenting: number;
  disponibilidad: 'disponible' | 'ocupado';
  estadoPublicacion: 'borrador' | 'publicado' | 'retirado' | 'archivado';
}

// Servicio con los vehículos de la empresa que ha iniciado sesión.
@Injectable({ providedIn: 'root' })
export class Flota {
  listar(): Promise<Vehiculo[]> {
    return listarFlota();
  }
}
