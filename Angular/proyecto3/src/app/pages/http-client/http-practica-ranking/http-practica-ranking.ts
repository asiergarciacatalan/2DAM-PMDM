import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { map, switchMap } from 'rxjs';
import { HttpPracticaServicio } from '../../../service/http-practica';
import { CharacterConPuntos } from '../../../model/interfaz-practica';

@Component({
  selector: 'app-http-practica-ranking',
  imports: [RouterLink],
  templateUrl: './http-practica-ranking.html',
  styleUrl: './http-practica-ranking.css',
})
export class HttpPracticaRanking {
  private servicio = inject(HttpPracticaServicio);

  // Personajes con sus puntos, ordenados de mayor a menor:
  // - toObservable(ranking): emite al principio y cada vez que alguien vota
  // - switchMap: por cada emisión vuelve a pedir los personajes unidos con los votos
  // - map: los ordenamos por puntos
  personajes = toSignal(
    toObservable(this.servicio.ranking).pipe(
      switchMap(() => this.servicio.getPersonajesConPuntos()),
      map(lista => [...lista].sort((a, b) => b.puntos - a.puntos))
    )
  );

  // Modal de votación
  seleccionado = signal<CharacterConPuntos | null>(null); // personaje del modal (null = cerrado)
  voto = signal(0);                                        // estrellas pintadas (1 a 5)
  estrellas = [1, 2, 3, 4, 5];

  // Al pinchar en el nombre de la tarjeta se abre el modal
  abrirModal(personaje: CharacterConPuntos) {
    this.seleccionado.set(personaje);
    this.voto.set(0);
  }

  cerrarModal() {
    this.seleccionado.set(null);
  }

  // Al pinchar en una estrella se guarda el voto y se actualiza el total del modal
  votar(estrellas: number) {
    const personaje = this.seleccionado();
    if (personaje) {
      this.servicio.votar(personaje.id, estrellas);
      this.voto.set(estrellas);
      this.seleccionado.set({ ...personaje, puntos: personaje.puntos + estrellas });
    }
  }

  
  
}
