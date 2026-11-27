import { Component } from '@angular/core';
import { Mayusculas } from '../../../directivas/mayusculas';

// Ejercicio 3: appMayusculas convierte a mayúsculas lo que se escribe en un <input>
@Component({
  selector: 'app-directiva3',
  imports: [Mayusculas],
  templateUrl: './directiva3.html',
  styleUrl: './directiva3.css',
})
export class Directiva3 {}
