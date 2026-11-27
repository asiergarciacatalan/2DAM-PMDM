import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { HttpServicio4 } from '../../../service/http-servicio4';

@Component({
  selector: 'app-http-ejercicio4',
  imports: [RouterLink],
  templateUrl: './http-ejercicio4.html',
  styleUrl: './http-ejercicio4.css',
})
export class HttpEjercicio4 {
  // Traemos el servicio con inject()
  private servicio = inject(HttpServicio4);

  // toSignal() se suscribe al Observable del servicio por nosotros (y se desuscribe solo).
  // Mientras llega la respuesta vale undefined -> "Cargando..."
  usuarios = toSignal(this.servicio.getUsuarios());
}
