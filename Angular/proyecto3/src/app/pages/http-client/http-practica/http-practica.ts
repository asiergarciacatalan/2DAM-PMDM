import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { switchMap } from 'rxjs';
import { HttpPracticaServicio } from '../../../service/http-practica';

@Component({
  selector: 'app-http-practica',
  imports: [RouterLink],
  templateUrl: './http-practica.html',
  styleUrl: './http-practica.css',
})
export class HttpPractica {
  private servicio = inject(HttpPracticaServicio);

  // Personajes con sus puntos:
  // - toObservable(ranking): emite al principio y cada vez que alguien vota
  // - switchMap: por cada emisión vuelve a pedir los personajes unidos con los votos
  // - toSignal: se suscribe por nosotros y nos lo da como signal
  personajes = toSignal(
    toObservable(this.servicio.ranking).pipe(
      switchMap(() => this.servicio.getPersonajesConPuntos())
    )
  );


  
}
