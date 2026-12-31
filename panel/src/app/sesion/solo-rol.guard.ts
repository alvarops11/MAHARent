import { inject } from '@angular/core';
import { CanActivateFn, RedirectCommand, Router } from '@angular/router';
import { Sesion } from './sesion';

// A dónde va quien entra en la zona del otro rol.
const SU_SITIO: Record<string, string> = { empresa: '/panel', cliente: '/marketplace' };

// Guard: Angular lo ejecuta antes de abrir una ruta y solo la abre si devuelve true.
// Uso en app.routes.ts: canActivateChild: [soloRol('empresa')].
// Evita enseñar páginas que no tocan, pero no protege los datos: eso lo hace la API.
export const soloRol =
  (rol: 'cliente' | 'empresa'): CanActivateFn =>
  async (_ruta, estado) => {
    const sesion = inject(Sesion);
    const router = inject(Router);

    try {
      const usuario = await sesion.usuario();
      if (usuario?.rol === rol) return true;

      // Después de iniciar sesión, el login devuelve a la página que se había pedido.
      sesion.irA(
        usuario
          ? (SU_SITIO[usuario.rol] ?? '/')
          : `/login?volver=${encodeURIComponent(estado.url)}`,
      );
      return false;
    } catch {
      // La API no responde. La dirección no cambia, para poder reintentar.
      return new RedirectCommand(router.parseUrl('/sin-conexion'), {
        skipLocationChange: true,
      });
    }
  };
