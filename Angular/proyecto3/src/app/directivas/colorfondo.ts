import { Directive, HostBinding, HostListener, inject, Input, Renderer2 } from '@angular/core';


@Directive({

 selector: '[appColorFondo]',

})

export class ColorFondo {


 // El color de este botón: appColorFondo="#e11d48"
 @Input({ required: true }) appColorFondo = '';

 // El cuadrado que vamos a pintar (lo pasamos desde el HTML con #cuadro)
 @Input({ required: true }) cuadro!: HTMLElement;

 // Ponemos la manita del ratón encima del botón
 @HostBinding('style.cursor') cursor = 'pointer';


 private renderer = inject(Renderer2);


 // Al hacer click en el botón, pintamos el cuadrado con su color
 @HostListener('click') pintar() {

   this.renderer.setStyle(this.cuadro, 'backgroundColor', this.appColorFondo);

 }


}
