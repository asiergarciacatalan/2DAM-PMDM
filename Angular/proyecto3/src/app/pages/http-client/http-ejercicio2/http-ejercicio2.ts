import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, map, of } from 'rxjs';
import { HttpServicio2 } from '../../../service/http-servicio2';
import { Producto } from '../../../model/interfaz2';

@Component({
  selector: 'app-http-ejercicio2',
  imports: [],
  templateUrl: './http-ejercicio2.html',
  styleUrl: './http-ejercicio2.css',
})
export class HttpEjercicio2 {
  // Traemos el servicio con inject()
  private servicio = inject(HttpServicio2);

  // toSignal() se suscribe al Observable por nosotros (y se desuscribe solo)
  // - map: nos quedamos solo con el array "products" de la respuesta
  // - catchError: si la petición falla, mostramos el error y devolvemos una lista vacía
  // - initialValue: lista vacía mientras llega la respuesta
  listaProductos = toSignal(
    this.servicio.getProductos().pipe(
      map(respuesta => respuesta.products),
      catchError(error => {
        console.error('Error al obtener productos:', error);
        return of([] as Producto[]);
      })
    ),
    {
      initialValue: [] as Producto[]
    }
  );
}
