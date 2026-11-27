import { Component } from '@angular/core';
import { Copiar } from '../../../directivas/copiar';

// Ejercicio 6: appCopiar copia el email al portapapeles
@Component({
  selector: 'app-directiva6',
  imports: [Copiar],
  templateUrl: './directiva6.html',
  styleUrl: './directiva6.css',
})
export class Directiva6 {
  alumnos = [
    { nombre: 'Aitor García Pérez', email: 'aitor@ejemplo.com' },
    { nombre: 'Daniel Rodríguez Agudo', email: 'daniel@ejemplo.com' },
    { nombre: 'Pablo Fernández Pinazo', email: 'pablo@ejemplo.com' },
  ];
}
