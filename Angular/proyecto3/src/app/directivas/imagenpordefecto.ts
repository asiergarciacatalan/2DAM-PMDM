import { Directive, ElementRef, HostListener, inject, Input } from '@angular/core';

// Ejercicio 4: si la imagen no carga, pone una de reserva.
// Uso: <img [src]="alumno.img" appImagenPorDefecto>
//      <img [src]="alumno.img" appImagenPorDefecto="/img/alumnos/101.svg">
@Directive({
  selector: '[appImagenPorDefecto]',
})
export class ImagenPorDefecto {

  // Imagen de reserva (opcional). Si no se pone, usamos sin-foto.svg
  @Input() appImagenPorDefecto = '';

  private el = inject(ElementRef);

  // Para no entrar en bucle si la imagen de reserva tampoco existe
  private yaCambiada = false;

  // El evento 'error' salta cuando la imagen no se puede cargar
  @HostListener('error') alFallar() {
    if (this.yaCambiada) return;
    this.yaCambiada = true;
    this.el.nativeElement.src = this.appImagenPorDefecto || '/img/alumnos/sin-foto.svg';
  }

}
