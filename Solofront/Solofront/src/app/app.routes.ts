import { Routes } from '@angular/router';
import { ClienteComponent } from './cliente/cliente.component';
import { UsuariosComponent } from './Administracion/usuarios/usuarios.component';
import { RolesComponent } from './Administracion/roles/roles.component';
import { AccesosComponent } from './Administracion/accesos/accesos.component';
import { NuevoClienteComponent } from './cliente/nuevo-cliente/nuevo-cliente.component';
import { ProveedorComponent } from './proveedor/proveedor.component';
import { NuevoProveedorComponent } from './proveedor/nuevo-proveedor/nuevo-proveedor.component';

export const routes: Routes = [
  {
    path: '',
    component: ClienteComponent,
    pathMatch: 'full',
  },
  {
    path: 'nuevo-cliente',
    component: NuevoClienteComponent,
    pathMatch: 'full',
  },
  {
    path: 'editar-cliente/:parametro',
    component: NuevoClienteComponent,
    pathMatch: 'full',
  },
  {
    path: 'proveedor',
    component: ProveedorComponent,
    pathMatch: 'full',
  },
  {
    path: 'nuevo-proveedor',
    component: NuevoProveedorComponent,
    pathMatch: 'full',
  },
  {
    path: 'editar-proveedor/:parametro',
    component: NuevoProveedorComponent,
    pathMatch: 'full',
  },
  {
    path: 'admin',
    children: [
      {
        path: 'admin',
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
];
