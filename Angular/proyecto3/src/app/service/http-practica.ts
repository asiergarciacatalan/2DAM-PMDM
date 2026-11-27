import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, forkJoin, map, of, tap } from 'rxjs';
import { Character, CharacterConPuntos, RickAndMortyResponse } from '../model/interfaz-practica';

@Injectable({
  providedIn: 'root'
})
export class HttpPracticaServicio {
  private http = inject(HttpClient);
  private baseUrl = 'https://rickandmortyapi.com/api';

  // Aquí guardamos las votaciones: un objeto por personaje con su id y sus puntos
  ranking = signal<{ id: number, puntos: number }[]>([{ id: 0, puntos: 0 }]);

  // Petición a la API: listado de personajes de una página
  getCharacters(page: number = 1): Observable<RickAndMortyResponse<Character[]>> {
    return this.http.get<RickAndMortyResponse<Character[]>>(`${this.baseUrl}/character?page=${page}`);
  }

  // Une el array de personajes (API) con el array de votaciones (ranking)
  // - forkJoin: espera a que terminen los dos Observables y nos da los dos resultados juntos
  // - tap: solo para ver por consola lo que llega (no modifica nada)
  // - map: a cada personaje le añadimos sus puntos -> CharacterConPuntos
  getPersonajesConPuntos(): Observable<CharacterConPuntos[]> {
    return forkJoin({
      respuesta: this.getCharacters(),
      votos: of(this.ranking())
    }).pipe(
      tap(datos => console.log('Personajes y votos recibidos:', datos)),
      map(({ respuesta, votos }) =>
        respuesta.results.map(personaje => ({
          ...personaje,
          puntos: votos.find(v => v.id === personaje.id)?.puntos ?? 0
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
