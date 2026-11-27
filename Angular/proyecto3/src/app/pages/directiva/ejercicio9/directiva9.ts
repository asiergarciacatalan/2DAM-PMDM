import { Component, signal } from '@angular/core';
import { Repetir } from '../../../directivas/repetir';

// Ejercicio 9: *appRepetir pinta el contenido N veces con acceso al índice
@Component({
  selector: 'app-directiva9',
  imports: [Repetir],
  templateUrl: './directiva9.html',
  styleUrl: './directiva9.css',
})
export class Directiva9 {
  veces = signal(5);

  cambiar(event: Event) {
    this.veces.set(Number((event.target as HTMLInputElement).value));
  }
}
