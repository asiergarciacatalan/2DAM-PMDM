import { Directive, HostListener } from '@angular/core';

// Ejercicio 5: el input solo deja escribir números.
// Uso: <input type="text" appSoloNumeros>
@Directive({
  selector: '[appSoloNumeros]',
})
export class SoloNumeros {

  private numeros = '0123456789';

  // Teclas que sí dejamos pulsar aunque no sean números
  private permitidas = ['Backspace', 'Delete', 'Tab', 'ArrowLeft', 'ArrowRight'];

  // Al pulsar una tecla: si no es un número ni una tecla permitida, la bloqueamos
  @HostListener('keydown', ['$event'])
  alPulsar(event: KeyboardEvent) {
    if (!this.numeros.includes(event.key) && !this.permitidas.includes(event.key)) {
      event.preventDefault();
    }
  }

  // Al pegar: cancelamos el pegado normal y solo añadimos los números del texto
  @HostListener('paste', ['$event'])
  alPegar(event: ClipboardEvent) {
    event.preventDefault();
    const texto = event.clipboardData?.getData('text') || '';

    let soloNumeros = '';
    for (const letra of texto) {
      if (this.numeros.includes(letra)) {
        soloNumeros += letra;
      }
    }

    const input = event.target as HTMLInputElement;
    input.value = input.value + soloNumeros;
  }

}
