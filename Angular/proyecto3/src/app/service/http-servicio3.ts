import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, combineLatest, map } from 'rxjs';
import { Interfaz3, ProductoCard } from '../model/interfaz3';

@Injectable({
  providedIn: 'root'
})
export class HttpServicio3 {
  private http = inject(HttpClient);

  // Devolvemos el Observable y el componente se suscribe con toSignal()
  getProductos(): Observable<Interfaz3> {
    return this.http.get<Interfaz3>('https://dummyjson.com/products');
  }

  // ---------- TAREA VOLUNTARIA: traducción ----------

  // Traduce todos los productos.
  // combineLatest lanza todas las peticiones a la vez y emite el array (en el mismo orden)
  // cuando todas han respondido. Como cada petición HTTP emite una sola vez, solo emite una vez.
  traducirProductos(productos: ProductoCard[], idioma: string): Observable<ProductoCard[]> {
    return combineLatest(productos.map(producto => this.traducirProducto(producto, idioma)));
  }

  // Traduce el título y la descripción de un producto con Google Translate (no necesita API key).
  // Mandamos los dos textos juntos separados por un salto de línea (\n) para hacer solo 1 petición.
  private traducirProducto(producto: ProductoCard, idioma: string): Observable<ProductoCard> {
    const url = 'https://translate.googleapis.com/translate_a/single';
    const params = {
      client: 'gtx',
      sl: 'en',      // idioma origen
      tl: idioma,    // idioma destino
      dt: 't',
      q: producto.title + '\n' + producto.description
    };

    return this.http.get<any>(url, { params }).pipe(
      map(respuesta => {
        // La respuesta viene troceada por frases en respuesta[0]: unimos el texto traducido
        const texto: string = respuesta[0].map((trozo: any) => trozo[0]).join('');
        // Separamos otra vez título y descripción por el salto de línea
        const partes = texto.split('\n');
        return {
          ...producto,
          title: partes[0],
          description: partes.slice(1).join(' ')
        };
      })
    );
  }
}
