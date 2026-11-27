import { Component, inject, signal } from '@angular/core';
import { ImagenPorDefecto } from '../../../directivas/imagenpordefecto';
import { Resaltar } from '../../../directivas/resalto1';
import { Copiar } from '../../../directivas/copiar';
import { SoloRol } from '../../../directivas/solorol';
import { Tooltip } from '../../../directivas/tooltip';
import { MostrarSi } from '../../../directivas/mostrarsi';
import { Mayusculas } from '../../../directivas/mayusculas';
import { SoloNumeros } from '../../../directivas/solonumeros';
import { Repetir } from '../../../directivas/repetir';
import { AuthService, Rol } from '../../../service/auth-service';

export interface Alumno {
  id: number;
  nombre: string;
  curso: string;
  email: string;
  img: string;
}

// Reto final: ficha de alumnos usando las directivas creadas
@Component({
  selector: 'app-lista-alumnos',
  imports: [ImagenPorDefecto, Resaltar, Copiar, SoloRol, Tooltip, MostrarSi, Mayusculas, SoloNumeros, Repetir],
  templateUrl: './lista-alumnos.html',
  styleUrl: './lista-alumnos.css',
})
export class ListaAlumnos {

  auth = inject(AuthService);
  roles: Rol[] = ['alumno', 'profesor', 'admin'];

  // Aitor usa una foto que sí existe en /public; Daniel y Pablo mostrarán la de reserva
  alumnos = signal<Alumno[]>([
    { id: 1, nombre: 'Aitor García Pérez', curso: 'DAW-2', email: 'aitor@ejemplo.com', img: '/img/alumnos/101.svg' },
    { id: 2, nombre: 'Daniel Rodríguez Agudo', curso: 'DAW-2', email: 'daniel@ejemplo.com', img: '/img/no-existe.jpg' },
    { id: 3, nombre: 'Pablo Fernández Pinazo', curso: 'DAM-1', email: 'pablo@ejemplo.com', img: '' },
  ]);

  // Color de resaltado según el curso
  colorCurso(curso: string): string {
    const colores: Record<string, string> = {
      'DAW-1': '#fef3c7',
      'DAW-2': '#dbeafe',
      'DAM-1': '#dcfce7',
      'DAM-2': '#fce7f3',
    };
    return colores[curso] ?? 'yellow';
  }

  cambiarRol(event: Event) {
    this.auth.cambiarRol((event.target as HTMLSelectElement).value as Rol);
  }

  editar(alumno: Alumno) {
    alert(`Editando a ${alumno.nombre}`);
  }

  borrar(id: number) {
    this.alumnos.update(lista => lista.filter(a => a.id !== id));
  }

  vaciar() {
    this.alumnos.set([]);
  }

  anadir(id: HTMLInputElement, nombre: HTMLInputElement, curso: HTMLSelectElement, email: HTMLInputElement) {
    if (!id.value || !nombre.value.trim()) return;

    this.alumnos.update(lista => [
      ...lista,
      { id: Number(id.value), nombre: nombre.value.trim(), curso: curso.value, email: email.value.trim(), img: '' },
    ]);

    id.value = '';
    nombre.value = '';
    email.value = '';
  }

}
