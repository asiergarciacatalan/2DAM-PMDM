import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Interfaz4, Usuario } from '../model/interfaz4';

@Injectable({
  providedIn: 'root'
})
export class HttpServicio4 {
  private http = inject(HttpClient);

  // 20 usuarios españoles; con seed=angular salen siempre los mismos
  private url = 'https://randomuser.me/api/?results=20&nat=es&seed=angular&utm_source=chatgpt.com';

  // Listado de usuarios: devolvemos el Observable y el componente se suscribe con toSignal()
  // Con map nos quedamos solo con el array "results" de la respuesta
  getUsuarios(): Observable<Usuario[]> {
    return this.http.get<Interfaz4>(this.url).pipe(map(respuesta => respuesta.results));
  }

  // randomuser no permite pedir un usuario por su id, así que pedimos la misma
  // lista (misma seed = mismos usuarios) y buscamos el que tenga ese uuid
  getUsuario(uuid: string): Observable<Usuario | undefined> {
    return this.getUsuarios().pipe(map(lista => lista.find(u => u.login.uuid === uuid)));
  }
}
