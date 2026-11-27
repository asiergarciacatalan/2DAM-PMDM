import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { HttpPracticaServicio } from '../../../service/http-practica';

@Component({
  selector: 'app-http-practica-ranking',
  imports: [RouterLink],
  templateUrl: './http-practica-ranking.html',
  styleUrl: './http-practica-ranking.css',
})
export class HttpPracticaRanking {
  private servicio = inject(HttpPracticaServicio);

  // Personajes con sus puntos (mismo método del servicio que usa el listado)
  // y con map los ordenamos de mayor a menor puntos
  personajes = toSignal(
    this.servicio.getPersonajesConPuntos().pipe(
      map(lista => [...lista].sort((a, b) => b.puntos - a.puntos))
    )
  );
}
