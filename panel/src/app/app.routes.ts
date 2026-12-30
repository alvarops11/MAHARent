import { Routes } from '@angular/router';
import { Inicio } from './inicio/inicio';
import { soloEmpresa } from './sesion/solo-empresa.guard';
import { SinConexion } from './sin-conexion/sin-conexion';

// Qué componente se ve en cada dirección. Todas empiezan por /panel (index.html, <base>).
// Las páginas nuevas del panel llevan también canActivate: [soloEmpresa].
export const routes: Routes = [
  { path: '', component: Inicio, canActivate: [soloEmpresa] },
  { path: 'sin-conexion', component: SinConexion },
  { path: '**', redirectTo: '' },
];
