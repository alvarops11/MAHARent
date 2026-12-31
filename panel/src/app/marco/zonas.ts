// Las dos zonas privadas de la web. Comparten el marco (cabecera y menú lateral); aquí está lo que
// cambia de una a otra. Cada ruta de app.routes.ts dice cuál es la suya.

interface Enlace {
  texto: string;
  // Nombre del icono en frontend/assets/icons/sprite.svg, sin el prefijo «icon-».
  icono: string;
  ruta: string;
  // true si la página es de frontend/, no de Angular: se abre recargando.
  fuera?: boolean;
}

export interface Zona {
  // Se lee en la etiqueta de arriba y es el nombre del menú para los lectores de pantalla.
  nombre: string;
  tituloMenu: string;
  enlaces: Enlace[];
}

export const PANEL: Zona = {
  nombre: 'Panel de Empresa',
  tituloMenu: 'Operaciones Flota',
  enlaces: [
    { texto: 'Dashboard', icono: 'dashboard', ruta: '/panel' },
    { texto: 'Mis vehículos', icono: 'directions-car', ruta: '/panel/vehiculos' },
    { texto: 'Solicitudes', icono: 'assignment', ruta: '/panel/solicitudes' },
    { texto: 'Contratos', icono: 'receipt-long', ruta: '/panel/contratos' },
    { texto: 'Cancelaciones', icono: 'assignment-late', ruta: '/panel/cancelaciones' },
    { texto: 'Perfil de empresa', icono: 'manage-accounts', ruta: '/perfil-empresa', fuera: true },
  ],
};

export const MI_CUENTA: Zona = {
  nombre: 'Mi cuenta',
  tituloMenu: 'Zona de cliente',
  enlaces: [
    { texto: 'Resumen', icono: 'dashboard', ruta: '/mi-cuenta' },
    { texto: 'Mis solicitudes', icono: 'assignment', ruta: '/mi-cuenta/solicitudes' },
    { texto: 'Mis rentings', icono: 'receipt-long', ruta: '/mi-cuenta/rentings' },
    { texto: 'Mi perfil', icono: 'manage-accounts', ruta: '/mi-perfil', fuera: true },
  ],
};
