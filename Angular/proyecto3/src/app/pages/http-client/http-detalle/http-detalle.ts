import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { switchMap } from 'rxjs';
import { HttpServicio4 } from '../../../service/http-servicio4';
import { HttpDetalleMap } from '../http-detalle-map/http-detalle-map';

@Component({
  selector: 'app-http-detalle',
  imports: [RouterLink, HttpDetalleMap],
  templateUrl: './http-detalle.html',
  styleUrl: './http-detalle.css',
})
export class HttpDetalle {
  private servicio = inject(HttpServicio4);

  // Parámetro de la url con input():
  // la ruta es 'http-ejercicio4/:id', y como el input se llama igual (id)
  // Angular lo rellena solo (gracias a withComponentInputBinding() en app.config.ts)
  id = input.required<string>();

  // Usuario seleccionado, también con toSignal():
  // - toObservable(id): convierte el input en Observable (emite cada vez que cambia el id)
  // - switchMap: por cada id busca ese usuario
  user = toSignal(
    toObservable(this.id).pipe(
      switchMap(id => this.servicio.getUsuario(id))
    )
  );
}
