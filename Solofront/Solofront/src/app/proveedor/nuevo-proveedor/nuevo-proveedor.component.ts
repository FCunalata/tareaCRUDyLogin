import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProveedorService } from '../../Services/proveedor.service';

declare const Swal : any;
@Component({
  selector: 'app-nuevo-proveedor',
  imports: [RouterLink, FormsModule, ReactiveFormsModule, CommonModule],
  templateUrl: './nuevo-proveedor.component.html',
  styleUrl: './nuevo-proveedor.component.css'
})
export class NuevoProveedorComponent {
  proveedorforms: FormGroup = new FormGroup({});
  titulo_formulario = 'Registro de nuevo producto';
  id: number = 0;
  Editar: boolean = false;
  constructor(
    private proveedorServicio: ProveedorService,
    private navegacion: Router,
    private parametros: ActivatedRoute
  ) {
    this.proveedorforms = new FormGroup({
      nombres: new FormControl('', [
        Validators.required,
        Validators.minLength(3),
      ]),
      direccion: new FormControl('', [
        Validators.required,
        Validators.minLength(3),
      ]),
      telefono: new FormControl('', [
        Validators.required,
        Validators.minLength(3),
      ]),
    });
    this.parametros.params.subscribe((parametros) => {
      if (parametros['parametro']) {
        //actualizar
        this.titulo_formulario = 'Actualizar datos de proveedor';
        this.id = parametros['parametro'];
        this.Editar = true;
        this.proveedorServicio.unproveedor(this.id).subscribe((proveedor) => {
          this.proveedorforms.patchValue(proveedor);
        });
      } else {
        //nuevo producto
        this.proveedorforms.reset();
      }
    });
  }

  ngOnInit() {}
  guardarProveedor() {
    if (this.proveedorforms.invalid) {
      console.log('Formulario invalido');
      return;
    }
    Swal.fire({
      title: 'Desea guardar la informacion del proveedor?',
      showDenyButton: true,
      showCancelButton: true,
      confirmButtonText: 'Guardar',
      denyButtonText: `Cancelar`,
      icon: 'question',
    }).then((result: any) => {
      if (result.isConfirmed) {
        if (this.Editar == true) {
          const proveedor = this.proveedorforms.value;
          proveedor.id = this.id;
          this.proveedorServicio
            .actualizarProveedor(proveedor)
            .subscribe((proveedor) => {
              if (proveedor == null) {
                Swal.fire('proveedor', 'Error al guardar', 'error');
              }
              Swal.fire('proveedor', 'Se guardo con exito', 'success');
              this.proveedorforms.reset();
              this.navegacion.navigate(['/proveedor']);
            });
        } else {
          const proveedor = this.proveedorforms.value;
          this.proveedorServicio
            .guardarProveedor(proveedor)
            .subscribe((unproveedor) => {
              Swal.fire('Proveedor', 'Se guardo con exito', 'success');
              this.proveedorforms.reset();
              this.navegacion.navigate(['/proveedor']);
            });
        }
      } else if (result.isDenied) {
        Swal.fire('Proveedor', 'El usuario cancelo la operacion', 'success');
      }
    });
  }

}
