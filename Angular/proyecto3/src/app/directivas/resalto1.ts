import { Directive, ElementRef, HostListener, inject, Renderer2, Input } from '@angular/core';

// Ejercicios 1 y 2: resalta el elemento al pasar el ratón.
// Uso: <p appResaltar>Amarillo</p>  ·  <p appResaltar="lightblue" colorTexto="navy">Azul</p>
@Directive({
  selector: '[appResaltar]',
})
export class Resaltar {

  // Color de fondo (mismo nombre que el selector). Si viene vacío -> amarillo
  @Input() appResaltar = '';

  // Color de la letra (opcional)
  @Input() colorTexto = '';

  private element = inject(ElementRef);
  private renderer = inject(Renderer2);

  @HostListener('mouseenter') onMouseEnter() {
    this.renderer.setStyle(this.element.nativeElement, 'backgroundColor', this.appResaltar || 'yellow');
    if (this.colorTexto) {
      this.renderer.setStyle(this.element.nativeElement, 'color', this.colorTexto);
    }
  }

  @HostListener('mouseleave') onMouseLeave() {
    // Quitamos los estilos para que vuelva a su color original
    this.renderer.removeStyle(this.element.nativeElement, 'backgroundColor');
    this.renderer.removeStyle(this.element.nativeElement, 'color');
  }

}
