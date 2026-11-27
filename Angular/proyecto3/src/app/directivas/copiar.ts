import { Directive, ElementRef, HostBinding, HostListener, inject, Input, Renderer2 } from '@angular/core';

// Ejercicio 6: al hacer clic copia el texto y muestra "¡Copiado!" durante 1,5 segundos.
// Uso: <span [appCopiar]="alumno.email">{{ alumno.email }}</span>
@Directive({
  selector: '[appCopiar]',
})
export class Copiar {

  // Texto que se va a copiar
  @Input({ required: true }) appCopiar = '';

  // Ponemos la manita del ratón encima
  @HostBinding('style.cursor') cursor = 'pointer';

  private el = inject(ElementRef);
  private renderer = inject(Renderer2);

  @HostListener('click') async copiar() {
    // Copiamos el texto al portapapeles
    await navigator.clipboard.writeText(this.appCopiar);

    // Creamos un <span> verde con el aviso y lo metemos dentro del elemento
    const aviso = this.renderer.createElement('span');
    this.renderer.appendChild(aviso, this.renderer.createText(' ¡Copiado!'));
    this.renderer.setStyle(aviso, 'color', 'green');
    this.renderer.appendChild(this.el.nativeElement, aviso);

    // A los 1,5 segundos lo quitamos
    setTimeout(() => {
      this.renderer.removeChild(this.el.nativeElement, aviso);
    }, 1500);
  }

}
