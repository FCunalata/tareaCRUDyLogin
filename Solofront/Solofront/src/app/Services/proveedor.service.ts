import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { IProveedor } from '../interfases/iproveedor';

@Injectable({
  providedIn: 'root',
})
export class ProveedorService {
  private readonly rutaAPI = 'https://localhost:7112/api/Proveedor';
  constructor(private http: HttpClient) {}

  todos(): Observable<IProveedor[]> {
    var proveedor = this.http
      .get<IProveedor[]>(this.rutaAPI)
      .pipe(catchError(this.manejoErrores));
    return proveedor;
  }
  manejoErrores(error: HttpErrorResponse) {
    const msg = error.error?.message || error.statusText || 'Error de red';
    return throwError(() => {
      new Error(msg);
    });
  }

  guardarProveedor(proveedor: IProveedor): Observable<IProveedor> {
    return this.http
      .post<IProveedor>(this.rutaAPI, proveedor)
      .pipe(catchError(this.manejoErrores));
  }
  actualizarProveedor(proveedor: IProveedor): Observable<IProveedor> {
    return this.http
      .put<IProveedor>(`${this.rutaAPI}/${proveedor.id}`, proveedor)
      .pipe(catchError(this.manejoErrores));
  }
  unproveedor(id: number): Observable<IProveedor> {
    return this.http
      .get<IProveedor>(`${this.rutaAPI}/${id}`)
      .pipe(catchError(this.manejoErrores));
  }
  eliminarProveedor(id:number): Observable<number>{
    return this.http
      .delete<number>(`${this.rutaAPI}/${id}`)
      .pipe(catchError(this.manejoErrores));
  }
}
