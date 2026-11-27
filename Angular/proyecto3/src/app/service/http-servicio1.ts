import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Interfaz1 } from '../model/interfaz1';

@Injectable({
  providedIn: 'root'
})
export class HttpServicio1 {
  // HttpClient funciona porque en app.config.ts está provideHttpClient()
  http = inject(HttpClient);

  // Pide 20 usuarios españoles; con seed=angular salen siempre los mismos
  getUsuarios() {
    return this.http.get<Interfaz1>('https://randomuser.me/api/?results=20&nat=es&seed=angular');
  }
}
