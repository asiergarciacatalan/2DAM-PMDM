import { Component, computed, inject, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { map, of, switchMap } from 'rxjs';
import { HttpServicio3 } from '../../../service/http-servicio3';

@Component({
  selector: 'app-http-ejercicio3',
  imports: [],
  templateUrl: './http-ejercicio3.html',
  styleUrl: './http-ejercicio3.css',
})
export class HttpEjercicio3 {
  // Traemos el servicio con inject()
  private servicio = inject(HttpServicio3);

  // toSignal() se suscribe al Observable por nosotros (y se desuscribe solo).
  // Con map nos quedamos solo con el array "products" de la respuesta.
  // Mientras llega la respuesta vale undefined -> "Cargando..."
  productos = toSignal(
    this.servicio.getProductos().pipe(map(respuesta => respuesta.products))
  );

  // ---------- TAREA VOLUNTARIA: traducción ----------

  idiomas = [
    { codigo: 'en', nombre: 'English (original)' },
    { codigo: 'es', nombre: 'Español' },
    { codigo: 'fr', nombre: 'Français' },
    { codigo: 'de', nombre: 'Deutsch' },
    { codigo: 'it', nombre: 'Italiano' },
  ];

  idioma = signal('en');

  // Productos traducidos, también con toSignal():
  // - toObservable(idioma): convierte el signal en Observable (emite cada vez que cambia el idioma)
  // - switchMap: por cada idioma lanza la petición de traducción
  //   (si cambias rápido de idioma, cancela la anterior)
  // - En inglés devolvemos null = mostrar los originales
  traducidos = toSignal(
    toObservable(this.idioma).pipe(
      switchMap(idioma =>
        idioma === 'en'
          ? of(null)
          : this.servicio.traducirProductos(this.productos() ?? [], idioma)
      )
    )
  );

  // Lo que se pinta en pantalla: los traducidos si hay, si no los originales
  listaProductos = computed(() => this.traducidos() ?? this.productos());

  cambiarIdioma(evento: Event) {
    this.idioma.set((evento.target as HTMLSelectElement).value);
  }
}
