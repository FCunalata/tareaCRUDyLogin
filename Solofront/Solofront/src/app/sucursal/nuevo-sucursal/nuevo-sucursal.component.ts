import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { SucursalService } from '../../Services/sucursal.service';

declare const Swal : any;
@Component({
  selector: 'app-nuevo-sucursal',
  imports: [RouterLink, FormsModule, ReactiveFormsModule, CommonModule],
  templateUrl: './nuevo-sucursal.component.html',
  styleUrl: './nuevo-sucursal.component.css'
})
export class NuevoSucursalComponent {
  sucursalforms: FormGroup = new FormGroup({});
  titulo_formulario = 'Registro de nuevo Sucursal';
  id: number = 0;
  Editar: boolean = false;
  constructor(
    private sucursalServicio: SucursalService,
    private navegacion: Router,
    private parametros: ActivatedRoute
  ) {
    this.sucursalforms = new FormGroup({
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
        this.titulo_formulario = 'Actualizar datos de la sucursal';
        this.id = parametros['parametro'];
        this.Editar = true;
        this.sucursalServicio.unsucursal(this.id).subscribe((sucursal) => {
          this.sucursalforms.patchValue(sucursal);
        });
      } else {
        //nuevo producto
        this.sucursalforms.reset();
      }
    });
  }

  ngOnInit() {}
  guardarSucursal() {
    if (this.sucursalforms.invalid) {
      console.log('Formulario invalido');
      return;
    }
    Swal.fire({
      title: 'Desea guardar la informaciòn de la sucursal?',
      showDenyButton: true,
      showCancelButton: true,
      confirmButtonText: 'Guardar',
      denyButtonText: `Cancelar`,
      icon: 'question',
    }).then((result: any) => {
      if (result.isConfirmed) {
        if (this.Editar == true) {
          const sucursal = this.sucursalforms.value;
          sucursal.id = this.id;
          this.sucursalServicio
            .actualizarSucursal(sucursal)
            .subscribe((sucursal) => {
              if (sucursal == null) {
                Swal.fire('sucursal', 'Error al guardar', 'error');
              }
              Swal.fire('sucursal', 'Se guardo con exito', 'success');
              this.sucursalforms.reset();
              this.navegacion.navigate(['/sucursal']);
            });
        } else {
          const sucursal = this.sucursalforms.value;
          this.sucursalServicio
            .guardarSucursal(sucursal)
            .subscribe((unsucursal) => {
              Swal.fire('Sucursal', 'Se guardo con exito', 'success');
              this.sucursalforms.reset();
              this.navegacion.navigate(['/sucursal']);
            });
        }
      } else if (result.isDenied) {
        Swal.fire('Sucursal', 'El usuario cancelo la operacion', 'success');
      }
    });
  }

}
