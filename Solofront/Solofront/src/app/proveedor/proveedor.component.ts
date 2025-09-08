import { Component } from '@angular/core';
import { IProveedor } from '../interfases/iproveedor';
import { ProveedorService } from '../Services/proveedor.service';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

declare const Swal:any;

@Component({
  selector: 'app-proveedor',
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterLink],
  templateUrl: './proveedor.component.html',
  styleUrl: './proveedor.component.css'
})
export class ProveedorComponent {
  lista_proveedor$!: IProveedor[];

  constructor(private proveedorServicio: ProveedorService) {}

  ngOnInit() {
    this.cargaTabla();
  }
  cargaTabla() {
    this.proveedorServicio.todos().subscribe((proveedor) => {
      this.lista_proveedor$ = proveedor;
    });
  }

  eliminarProveedor(id: number) {
    Swal.fire({
      title: 'Proveedor',
      text: 'Esta seguro que desea eliminar este Proveedor?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#838688ff',
      confirmButtonText: 'Eliminar!!!!!!',
    }).then((result: any) => {
      if (result.isConfirmed) {
        this.proveedorServicio.eliminarProveedor(id).subscribe((id) => {
          if (id > 0) {
            this.cargaTabla();
            Swal.fire(
              'Proveedor Eliminado!',
              'Gracias por confiar en nuestros servicios!.',
              'success'
            );
          }
        });
      }
    });
  }

  variables_sesion(id: number) {
    sessionStorage.setItem('id_proveedor', id.toString());
  }
  eliminarvariable() {
    sessionStorage.removeItem('id_proveedor');
  }
}
