import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { ISucursal} from '../interfases/isucursal';

@Injectable({
  providedIn: 'root',
})
export class SucursalService {
  private readonly rutaAPI = 'http://localhost:5261/api/Sucursal';
  constructor(private http: HttpClient) {}

  todos(): Observable<ISucursal[]> {
    var sucursal = this.http
      .get<ISucursal[]>(this.rutaAPI)
      .pipe(catchError(this.manejoErrores));
    return sucursal;
  }
  manejoErrores(error: HttpErrorResponse) {
    const msg = error.error?.message || error.statusText || 'Error de red';
    return throwError(() => {
      new Error(msg);
    });
  }

  guardarSucursal(sucursal: ISucursal): Observable<ISucursal> {
    return this.http
      .post<ISucursal>(this.rutaAPI, sucursal)
      .pipe(catchError(this.manejoErrores));
  }
  actualizarSucursal(sucursal: ISucursal): Observable<ISucursal> {
    return this.http
      .put<ISucursal>(`${this.rutaAPI}/${sucursal.id}`, sucursal)
      .pipe(catchError(this.manejoErrores));
  }
  unsucursal(id: number): Observable<ISucursal> {
    return this.http
      .get<ISucursal>(`${this.rutaAPI}/${id}`)
      .pipe(catchError(this.manejoErrores));
  }
  eliminarSucursal(id:number): Observable<number>{
    return this.http
      .delete<number>(`${this.rutaAPI}/${id}`)
      .pipe(catchError(this.manejoErrores));
  }
}
