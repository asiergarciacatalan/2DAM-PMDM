import { Component } from '@angular/core';
import { Resaltar } from '../../../directivas/resalto1';

// Ejercicio 2: appResaltar con color de fondo y de texto personalizables
@Component({
  selector: 'app-directiva2',
  imports: [Resaltar],
  templateUrl: './directiva2.html',
  styleUrl: './directiva2.css',
})
export class Directiva2 {}
