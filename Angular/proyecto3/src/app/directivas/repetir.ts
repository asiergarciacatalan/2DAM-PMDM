import { Directive, inject, Input, TemplateRef, ViewContainerRef } from '@angular/core';

// Ejercicio 9: pinta el contenido tantas veces como diga el número (un @for casero).
// Uso: <span *appRepetir="5; let i = index">★ {{ i + 1 }} </span>
@Directive({
  selector: '[appRepetir]',
})
export class Repetir {

  private tpl = inject(TemplateRef);       // el molde (lo que lleva el *)
  private vcr = inject(ViewContainerRef);  // el hueco donde se pintan las copias

  @Input() set appRepetir(veces: number) {
    // Si cambia el número, vaciamos y volvemos a pintar
    this.vcr.clear();
    for (let i = 0; i < veces; i++) {
      // { index: i } es lo que permite escribir "let i = index" en el HTML
      this.vcr.createEmbeddedView(this.tpl, { index: i });
    }
  }

}
