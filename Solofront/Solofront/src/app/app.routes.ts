import { Routes } from '@angular/router';
import { ClienteComponent } from './cliente/cliente.component';
import { UsuariosComponent } from './Administracion/usuarios/usuarios.component';
import { RolesComponent } from './Administracion/roles/roles.component';
import { AccesosComponent } from './Administracion/accesos/accesos.component';
import { NuevoClienteComponent } from './cliente/nuevo-cliente/nuevo-cliente.component';
import { SucursalComponent } from './sucursal/sucursal.component';
import { NuevoSucursalComponent } from './sucursal/nuevo-sucursal/nuevo-sucursal.component';
import { authGuard } from './guards/auth.guard';
import { LoginComponent } from './login/login.component';

export const routes: Routes = [
  {
    path: 'login',
    component: LoginComponent,
    pathMatch: 'full',
  },
  {
    path: '',
    redirectTo: 'login', 
    pathMatch: 'full'
  },
  {
    path: 'clientes',
    component: ClienteComponent,
    canActivate: [authGuard], 
    pathMatch: 'full',
  },
  {
    path: 'nuevo-cliente',
    component: NuevoClienteComponent,
    canActivate: [authGuard],
    pathMatch: 'full',
  },
  {
    path: 'editar-cliente/:parametro',
    component: NuevoClienteComponent,
    canActivate: [authGuard],
    pathMatch: 'full',
  },
  {
    path: 'sucursal',
    component: SucursalComponent,
    canActivate: [authGuard],
    pathMatch: 'full',
  },
  {
    path: 'nuevo-sucursal',
    component: NuevoSucursalComponent,
    canActivate: [authGuard],
    pathMatch: 'full',
  },
  {
    path: 'editar-sucursal/:parametro',
    component: NuevoSucursalComponent,
    canActivate: [authGuard],
    pathMatch: 'full',
  },
  {
    path: 'admin',
    canActivate: [authGuard],
    children: [
      {
        path: 'usuarios',
        component: UsuariosComponent,
      },
      {
        path: 'roles',
        component: RolesComponent,
      },
      {
        path: 'accesos',
        component: AccesosComponent,
      },
    ],
  },
  {
    path: '**',
    redirectTo: 'login'
  }
];
