import { Injectable } from '@angular/core';
import { obtenerEmpresa } from '@web/api/usuarios.js';
import { salir, usuarioActual } from '@web/sesion.js';

export interface Usuario {
  email: string;
  rol: string;
  // Solo en los clientes, y opcional (T-11).
  nombre?: string;
}

export interface Empresa {
  nombreComercial: string;
}

// Servicio: da a los componentes los datos de la sesión. Por dentro usa el mismo código que
// el resto de la web (frontend/js), que ya renueva la sesión cuando caduca.
@Injectable({ providedIn: 'root' })
export class Sesion {
  // null si no hay nadie con la sesión iniciada.
  usuario(): Promise<Usuario | null> {
    return usuarioActual();
  }

  empresa(): Promise<Empresa> {
    return obtenerEmpresa();
  }

  // Al terminar, lleva a la página de inicio.
  cerrar(): Promise<void> {
    return salir();
  }

  // Sale hacia otra página de la web, que ya no es de Angular.
  irA(direccion: string): void {
    window.location.replace(direccion);
  }
}
