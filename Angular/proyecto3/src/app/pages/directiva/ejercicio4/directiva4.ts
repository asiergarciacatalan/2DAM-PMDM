import { Component } from '@angular/core';
import { ImagenPorDefecto } from '../../../directivas/imagenpordefecto';

// Ejercicio 4: appImagenPorDefecto sustituye las imágenes que no cargan
@Component({
  selector: 'app-directiva4',
  imports: [ImagenPorDefecto],
  templateUrl: './directiva4.html',
  styleUrl: './directiva4.css',
})
export class Directiva4 {
  fotos = [
    { titulo: 'Imagen que existe', src: '/img/alumnos/101.svg', reserva: '' },
    { titulo: 'Imagen que no existe', src: '/img/no-existe.jpg', reserva: '' },
    { titulo: 'src vacío', src: '', reserva: '' },
    { titulo: 'Reserva personalizada', src: '/img/otra-que-no-existe.png', reserva: '/img/alumnos/102.svg' },
    { titulo: 'La reserva tampoco existe (sin bucle)', src: '/img/rota.png', reserva: '/img/reserva-rota.png' },
  ];
}
