import { Directive, ElementRef, HostListener, inject, Input, Renderer2 } from '@angular/core';

// Ejercicio 7: al pasar el ratón aparece un recuadro oscuro con un texto encima del elemento.
// Uso: <button appTooltip="Imprime el carnet del alumno">Imprimir</button>
@Directive({
  selector: '[appTooltip]',
})
export class Tooltip {

  // Texto del tooltip
  @Input() appTooltip = '';

  private el = inject(ElementRef);
  private renderer = inject(Renderer2);

  // Aquí guardamos el recuadro para poder quitarlo luego
  private tooltip: any = null;

  @HostListener('mouseenter') mostrar() {
    // El elemento tiene que ser 'relative' para colocar el tooltip encima de él
    this.renderer.setStyle(this.el.nativeElement, 'position', 'relative');

    // Creamos el recuadro con su texto
    this.tooltip = this.renderer.createElement('div');
    this.renderer.appendChild(this.tooltip, this.renderer.createText(this.appTooltip));

    // Le damos estilos
    this.renderer.setStyle(this.tooltip, 'position', 'absolute');
    this.renderer.setStyle(this.tooltip, 'bottom', '110%');
    this.renderer.setStyle(this.tooltip, 'left', '0');
    this.renderer.setStyle(this.tooltip, 'backgroundColor', '#1B2F4D');
    this.renderer.setStyle(this.tooltip, 'color', 'white');
    this.renderer.setStyle(this.tooltip, 'padding', '4px 8px');
    this.renderer.setStyle(this.tooltip, 'borderRadius', '6px');
    this.renderer.setStyle(this.tooltip, 'fontSize', '12px');
    this.renderer.setStyle(this.tooltip, 'whiteSpace', 'nowrap');

    // Lo metemos dentro del elemento
    this.renderer.appendChild(this.el.nativeElement, this.tooltip);
  }

  @HostListener('mouseleave') ocultar() {
    // Lo quitamos al salir el ratón
    this.renderer.removeChild(this.el.nativeElement, this.tooltip);
    this.tooltip = null;
  }

}
