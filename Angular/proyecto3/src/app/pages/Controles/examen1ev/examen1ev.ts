import { Component, inject } from '@angular/core';
import { ComedorServicio } from '../../../service/comedor-servicio';
import { BuscadorServicio } from '../../../service/buscador-servicio';
import { ImagenPorDefecto } from '../../../directivas/imagenpordefecto';

@Component({
  imports: [ImagenPorDefecto],
  selector: 'app-examen1ev',
  styleUrl: './examen1ev.css',
  templateUrl: './examen1ev.html',
})
export class Examen1ev {
  // Traemos los servicios con inject()
  servicio = inject(ComedorServicio);
  buscador = inject(BuscadorServicio);

  // Fecha de hoy
  hoy = this.servicio.hoy;

  // Resumen: se lo pedimos al servicio (son funciones para que
  // se vuelvan a calcular al pulsar Registrar / Quitar)
  conComedor() {
    return this.servicio.alumnosConComedor();
  }
  registradosHoy() {
    return this.servicio.alumnosRegistradosHoy();
  }
  ausentes() {
    return this.servicio.alumnosAusentes();
  }

  // ¿Está registrado hoy? (para saber qué botón enseñar)
  estaRegistrado(alumno: any) {
    return this.servicio.estaRegistrado(alumno);
  }

  // Botón Registrar / Quitar
  cambiarRegistro(alumno: any) {
    this.servicio.cambiarRegistro(alumno);
  }

  // Alumnos según lo escrito en el buscador del header
  alumnosFiltrados() {
    return this.servicio.buscarAlumnos(this.buscador.texto());
  }
}
