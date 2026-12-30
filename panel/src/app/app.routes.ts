import { Routes } from '@angular/router';
import { ListaCancelaciones } from './cancelaciones/lista-cancelaciones';
import { ListaContratos } from './contratos/lista-contratos';
import { ListaVehiculos } from './flota/lista-vehiculos';
import { Inicio } from './inicio/inicio';
import { Marco } from './marco/marco';
import { soloEmpresa } from './sesion/solo-empresa.guard';
import { ListaSolicitudes } from './solicitudes/lista-solicitudes';
import { SinConexion } from './sin-conexion/sin-conexion';

// Qué componente se ve en cada dirección. Todas empiezan por /panel (index.html, <base>).
export const routes: Routes = [
  { path: 'sin-conexion', component: SinConexion, title: 'Sin conexión | MAHARent' },
  {
    // Las páginas del panel van en children: comparten el marco, y canActivateChild pasa el guard
    // cada vez que se abre una. Así ninguna se queda sin proteger por olvido.
    path: '',
    component: Marco,
    canActivateChild: [soloEmpresa],
    children: [
      { path: '', component: Inicio, title: 'Panel de empresa | MAHARent' },
      { path: 'vehiculos', component: ListaVehiculos, title: 'Mis vehículos | MAHARent' },
      { path: 'solicitudes', component: ListaSolicitudes, title: 'Solicitudes | MAHARent' },
      { path: 'contratos', component: ListaContratos, title: 'Contratos | MAHARent' },
      { path: 'cancelaciones', component: ListaCancelaciones, title: 'Cancelaciones | MAHARent' },
    ],
  },
  { path: '**', redirectTo: '' },
];
