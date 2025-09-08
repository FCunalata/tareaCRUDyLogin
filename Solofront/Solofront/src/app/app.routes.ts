import { Routes } from '@angular/router';
import { ClienteComponent } from './cliente/cliente.component';
import { UsuariosComponent } from './Administracion/usuarios/usuarios.component';
import { RolesComponent } from './Administracion/roles/roles.component';
import { AccesosComponent } from './Administracion/accesos/accesos.component';
import { NuevoClienteComponent } from './cliente/nuevo-cliente/nuevo-cliente.component';
import { ProveedorComponent } from './proveedor/proveedor.component';
import { NuevoProveedorComponent } from './proveedor/nuevo-proveedor/nuevo-proveedor.component';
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
    redirectTo: 'login', // ← Redirige a login por defecto
    pathMatch: 'full'
  },
  {
    path: 'clientes',
    component: ClienteComponent,
    canActivate: [authGuard], // ← Protege la ruta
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
    path: 'proveedor',
    component: ProveedorComponent,
    canActivate: [authGuard],
    pathMatch: 'full',
  },
  {
    path: 'nuevo-proveedor',
    component: NuevoProveedorComponent,
    canActivate: [authGuard],
    pathMatch: 'full',
  },
  {
    path: 'editar-proveedor/:parametro',
    component: NuevoProveedorComponent,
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
