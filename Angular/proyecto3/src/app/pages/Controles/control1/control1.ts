import { Component, inject } from '@angular/core';
import { Control1Servicio } from '../../../service/control1-servicio';

// Modelo de datos: cómo es una tarea
export interface Tarea {
  nombre: string;
  descripcion: string;
  estado: string;
  cumplido: number;     // porcentaje de 0 a 100
  img: string;
}

@Component({
  imports: [],
  selector: 'app-control1',
  styleUrl: './control1.css',
  templateUrl: './control1.html',
})
export class Control1 {
  // Traemos el servicio con inject()
  servicio = inject(Control1Servicio);

  // Pedimos la lista al servicio con su método
  listaTareas = this.servicio.obtenerTareas();

  // Botón +: el componente NO hace la cuenta, se lo pide al servicio
  sumarProgreso(tarea: Tarea) {
    this.servicio.sumarProgreso(tarea);
  }

  // Botón -: igual, se lo pide al servicio
  restarProgreso(tarea: Tarea) {
    this.servicio.restarProgreso(tarea);
  }
}
