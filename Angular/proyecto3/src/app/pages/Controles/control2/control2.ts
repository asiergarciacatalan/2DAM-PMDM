import { Component } from '@angular/core';
import { ColorFondo } from '../../../directivas/colorfondo';

@Component({
  imports: [ColorFondo],
  selector: 'app-control2',
  styleUrl: './control2.css',
  templateUrl: './control2.html',
})
export class Control2 {
  // Nombre del último color pulsado (se muestra dentro del cuadrado)
  nombreSeleccionado = '';

  // Lista de todos los códigos que se han ido pulsando
  coloresPulsados: string[] = [];

  // Se llama al pulsar un botón de color (el pintado lo hace la directiva)
  seleccionarColor(codigo: string, nombre: string) {
    this.nombreSeleccionado = nombre;
    this.coloresPulsados.push(codigo);
  }
}
