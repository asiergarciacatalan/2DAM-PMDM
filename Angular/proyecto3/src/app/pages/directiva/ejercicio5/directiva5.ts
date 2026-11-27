import { Component, signal } from '@angular/core';
import { SoloNumeros } from '../../../directivas/solonumeros';

// Ejercicio 5: appSoloNumeros para el campo "Nº de alumno"
@Component({
  selector: 'app-directiva5',
  imports: [SoloNumeros],
  templateUrl: './directiva5.html',
  styleUrl: './directiva5.css',
})
export class Directiva5 {
  valor = signal('');

  alEscribir(event: Event) {
    this.valor.set((event.target as HTMLInputElement).value);
  }
}
