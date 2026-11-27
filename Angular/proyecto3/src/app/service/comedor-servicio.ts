import { Injectable } from '@angular/core';
// Traemos los datos del JSON que está en la carpeta /public
import datos from '../../../public/data/comedor.json';

@Injectable({
  providedIn: 'root'
})
export class ComedorServicio {

  // Fecha de hoy escrita igual que en el JSON: "12/11/2026"
  hoy = new Date().toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit', year: 'numeric' });

  // Lista de alumnos (sale del JSON)
  alumnos = datos.alumnos;

  // Alumnos con el comedor contratado
  alumnosConComedor() {
    let lista = [];
    for (let alumno of this.alumnos) {
      if (alumno.contratado) {
        lista.push(alumno);
      }
    }
    return lista;
  }

  // Alumnos registrados hoy
  alumnosRegistradosHoy() {
    let lista = [];
    for (let alumno of this.alumnos) {
      if (alumno.usos.includes(this.hoy)) {
        lista.push(alumno);
      }
    }
    return lista;
  }

  // Alumnos con comedor contratado que hoy NO están registrados
  alumnosAusentes() {
    let lista = [];
    for (let alumno of this.alumnos) {
      if (alumno.contratado && !alumno.usos.includes(this.hoy)) {
        lista.push(alumno);
      }
    }
    return lista;
  }

  // Alumnos cuyo nombre contiene el texto del buscador
  buscarAlumnos(texto: string) {
    let lista = [];
    for (let alumno of this.alumnos) {
      if (alumno.nombre.toLowerCase().includes(texto.toLowerCase())) {
        lista.push(alumno);
      }
    }
    return lista;
  }

  // ¿Está registrado hoy el alumno?
  estaRegistrado(alumno: any) {
    return alumno.usos.includes(this.hoy);
  }

  // Botón Registrar / Quitar
  cambiarRegistro(alumno: any) {
    if (alumno.usos.includes(this.hoy)) {
      // QUITAR: buscamos dónde está la fecha de hoy y la borramos
      let posicion = alumno.usos.indexOf(this.hoy);
      alumno.usos.splice(posicion, 1);
    } else {
      // REGISTRAR: añadimos la fecha de hoy
      alumno.usos.push(this.hoy);
    }
  }
}
