import { Component } from '@angular/core';
import { Tooltip } from '../../../directivas/tooltip';

// Ejercicio 7: appTooltip muestra un recuadro con texto al pasar el ratón
@Component({
  selector: 'app-directiva7',
  imports: [Tooltip],
  templateUrl: './directiva7.html',
  styleUrl: './directiva7.css',
})
export class Directiva7 {}
