import { Injectable } from '@angular/core';
import { actualizarVehiculo, crearVehiculo, listarFlota } from '@web/api/vehiculos.js';

// Lo que rellena la empresa en el formulario. Son los campos de la T-11 (#108).
export interface DatosVehiculo {
  matricula: string;
  marca: string;
  modelo: string;
  anio: number;
  precioMensual: number;
  duracionRenting: number;
  disponibilidad: 'disponible' | 'ocupado';
  descripcion: string;
}

// Un vehículo guardado: esos datos más lo que decide la API.
export interface Vehiculo extends DatosVehiculo {
  id: string;
  estadoPublicacion: 'borrador' | 'publicado' | 'retirado' | 'archivado';
}

// Servicio con los vehículos de la empresa que ha iniciado sesión.
@Injectable({ providedIn: 'root' })
export class Flota {
  listar(): Promise<Vehiculo[]> {
    return listarFlota();
  }

  // Crea el vehículo o, si se indica su id, lo modifica. Devuelve cómo ha quedado.
  guardar(datos: DatosVehiculo, id?: string): Promise<Vehiculo> {
    return id ? actualizarVehiculo(id, datos) : crearVehiculo(datos);
  }
}
