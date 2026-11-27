import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class BuscadorServicio {
  // Lo que el usuario ha escrito en el buscador del header.
  // Es una signal para que el examen se entere cuando cambia
  // (el header y el examen son componentes distintos).
  texto = signal('');
}
