import { Component } from '@angular/core';
import { ISucursal } from '../interfases/isucursal';
import { SucursalService } from '../Services/sucursal.service';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

declare const Swal:any;

@Component({
  selector: 'app-sucursal',
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterLink],
  templateUrl: './sucursal.component.html',
  styleUrl: './sucursal.component.css'
})
export class SucursalComponent {
  lista_sucursal$!: ISucursal[];

  constructor(private sucursalServicio: SucursalService) {}

  ngOnInit() {
    this.cargaTabla();
  }
  cargaTabla() {
    this.sucursalServicio.todos().subscribe((sucursal) => {
      this.lista_sucursal$ = sucursal;
    });
  }

  eliminarSucursal(id: number) {
    Swal.fire({
      title: 'Sucursal',
      text: 'Esta seguro que desea eliminar esta Sucursal?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#838688ff',
      confirmButtonText: 'Eliminar!!!!!!',
    }).then((result: any) => {
      if (result.isConfirmed) {
        this.sucursalServicio.eliminarSucursal(id).subscribe((id) => {
          if (id > 0) {
            this.cargaTabla();
            Swal.fire(
              'Sucursal Eliminado!',
              'Gracias por confiar en nuestros servicios!.',
              'success'
            );
          }
        });
      }
    });
  }

  variables_sesion(id: number) {
    sessionStorage.setItem('id_sucursal', id.toString());
  }
  eliminarvariable() {
    sessionStorage.removeItem('id_sucursal');
  }
}
