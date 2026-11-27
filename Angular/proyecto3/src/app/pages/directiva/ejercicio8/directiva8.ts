import { Component, signal } from '@angular/core';
import { MostrarSi } from '../../../directivas/mostrarsi';

// Ejercicio 8: *appMostrarSi, nuestro propio ngIf
@Component({
  selector: 'app-directiva8',
  imports: [MostrarSi],
  templateUrl: './directiva8.html',
  styleUrl: './directiva8.css',
})
export class Directiva8 {
  alumnos = signal<string[]>(['Aitor', 'Daniel', 'Pablo']);
  private contador = 1;

  anadir() {
    this.alumnos.update(l => [...l, `Alumno ${this.contador++}`]);
  }

  quitar() {
    this.alumnos.update(l => l.slice(0, -1));
  }
}
