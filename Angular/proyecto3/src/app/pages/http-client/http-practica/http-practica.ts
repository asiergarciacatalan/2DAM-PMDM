import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { switchMap } from 'rxjs';
import { HttpPracticaServicio } from '../../../service/http-practica';
import { CharacterConPuntos } from '../../../model/interfaz-practica';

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

  // Modal de votación
  seleccionado = signal<CharacterConPuntos | null>(null); // personaje del modal (null = cerrado)
  voto = signal(0);                                        // estrellas marcadas (1 a 5)
  estrellas = [1, 2, 3, 4, 5];

  abrirModal(personaje: CharacterConPuntos) {
    this.seleccionado.set(personaje);
    this.voto.set(0);
  }

  cerrarModal() {
    this.seleccionado.set(null);
  }

  votar() {
    const personaje = this.seleccionado();
    if (personaje && this.voto() > 0) {
      this.servicio.votar(personaje.id, this.voto());
      this.cerrarModal();
    }
  }
}
