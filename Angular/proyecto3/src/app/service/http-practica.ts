import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, tap } from 'rxjs';
import { Character, CharacterConPuntos, RickAndMortyResponse } from '../model/interfaz-practica';

@Injectable({
  providedIn: 'root'
})
export class HttpPracticaServicio {
  private http = inject(HttpClient);
  private baseUrl = 'https://rickandmortyapi.com/api';

  // Aquí guardamos las votaciones: un objeto por personaje con su id y sus puntos
  ranking = signal<{ id: number, puntos: number }[]>([{ id: 0, puntos: 0 }]);

  // Pide los personajes a la API y a cada uno le añade sus puntos del ranking
  // - http.get: hace la petición y devuelve un Observable
  // - tap: solo para ver por consola lo que llega (no modifica nada)
  // - map: a cada personaje le añadimos sus puntos -> CharacterConPuntos
  //   (el ranking es un signal, así que lo leemos directamente con this.ranking())
  getPersonajesConPuntos(page: number = 1): Observable<CharacterConPuntos[]> {
    return this.http.get<RickAndMortyResponse<Character[]>>(`${this.baseUrl}/character?page=${page}`).pipe(
      tap(respuesta => console.log('Personajes recibidos:', respuesta)),
      map(respuesta =>
        respuesta.results.map(personaje => ({
          ...personaje,
          puntos: this.ranking().find(v => v.id === personaje.id)?.puntos ?? 0
        }))
      )
    );
  }

  // Guarda un voto (1 a 5). Si el personaje ya tenía votos se suman, si no se añade al array
  votar(id: number, puntos: number) {
    this.ranking.update(lista => {
      const existe = lista.find(v => v.id === id);
      if (existe) {
        return lista.map(v => v.id === id ? { id: v.id, puntos: v.puntos + puntos } : v);
      }
      return [...lista, { id, puntos }];
    });
  }
}
