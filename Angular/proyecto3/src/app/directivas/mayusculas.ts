import { Directive, HostListener } from '@angular/core';

// Ejercicio 3: pasa a mayúsculas lo que se escribe en un input.
// Uso: <input type="text" appMayusculas>
@Directive({
  selector: '[appMayusculas]',
})
export class Mayusculas {

  // Cada vez que se escribe algo en el input...
  @HostListener('input', ['$event'])
  alEscribir(event: Event) {
    const input = event.target as HTMLInputElement;
    input.value = input.value.toUpperCase();
  }

}
