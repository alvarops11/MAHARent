import { Routes } from '@angular/router';
import { ListaCancelaciones } from './cancelaciones/lista-cancelaciones';
import { ListaContratos } from './contratos/lista-contratos';
import { MisRentings } from './cuenta/mis-rentings';
import { MisSolicitudes } from './cuenta/mis-solicitudes';
import { ResumenCuenta } from './cuenta/resumen-cuenta';
import { ListaVehiculos } from './flota/lista-vehiculos';
import { Inicio } from './inicio/inicio';
import { Marco } from './marco/marco';
import { MI_CUENTA, PANEL } from './marco/zonas';
import { soloRol } from './sesion/solo-rol.guard';
import { ListaSolicitudes } from './solicitudes/lista-solicitudes';
import { SinConexion } from './sin-conexion/sin-conexion';

// Qué componente se ve en cada dirección. Hay dos zonas privadas, una por rol, con el mismo marco.
export const routes: Routes = [
  { path: 'sin-conexion', component: SinConexion, title: 'Sin conexión | MAHARent' },
  {
    // Las páginas van en children: comparten el marco, y canActivateChild pasa el guard cada vez
    // que se abre una. Así ninguna se queda sin proteger por olvido.
    path: 'panel',
    component: Marco,
    data: { zona: PANEL },
    canActivateChild: [soloRol('empresa')],
    children: [
      { path: '', component: Inicio, title: 'Panel de empresa | MAHARent' },
      { path: 'vehiculos', component: ListaVehiculos, title: 'Mis vehículos | MAHARent' },
      { path: 'solicitudes', component: ListaSolicitudes, title: 'Solicitudes | MAHARent' },
      { path: 'contratos', component: ListaContratos, title: 'Contratos | MAHARent' },
      { path: 'cancelaciones', component: ListaCancelaciones, title: 'Cancelaciones | MAHARent' },
      { path: '**', redirectTo: '' },
    ],
  },
  {
    path: 'mi-cuenta',
    component: Marco,
    data: { zona: MI_CUENTA },
    canActivateChild: [soloRol('cliente')],
    children: [
      { path: '', component: ResumenCuenta, title: 'Mi cuenta | MAHARent' },
      { path: 'solicitudes', component: MisSolicitudes, title: 'Mis solicitudes | MAHARent' },
      { path: 'rentings', component: MisRentings, title: 'Mis rentings | MAHARent' },
      { path: '**', redirectTo: '' },
    ],
  },
  { path: '**', redirectTo: 'panel' },
];
