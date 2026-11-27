import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Interfaz2 } from '../model/interfaz2';

@Injectable({
  providedIn: 'root'
})
export class HttpServicio2 {
  // HttpClient funciona porque en app.config.ts está provideHttpClient()
  private http = inject(HttpClient);

  // El servicio solo pide los datos y devuelve el Observable al componente
  getProductos(): Observable<Interfaz2> {
    return this.http.get<Interfaz2>('https://dummyjson.com/products?utm_source=chatgpt.com');
  }
}
