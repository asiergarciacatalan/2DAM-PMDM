import { Directive, inject, Input, TemplateRef, ViewContainerRef } from '@angular/core';

// Ejercicio 8: nuestro propio ngIf. Muestra el contenido solo si la condición es verdadera.
// Uso: <p *appMostrarSi="alumnos.length > 0">Hay {{ alumnos.length }} alumnos</p>
@Directive({
  selector: '[appMostrarSi]',
})
export class MostrarSi {

  private tpl = inject(TemplateRef);
  private vcr = inject(ViewContainerRef);
  private visible = false;

  // El setter se ejecuta cada vez que cambia la condición
  @Input() set appMostrarSi(condicion: boolean) {
    if (condicion && !this.visible) {
      this.vcr.createEmbeddedView(this.tpl); // solo la creamos si no estaba ya
      this.visible = true;
    } else if (!condicion && this.visible) {
      this.vcr.clear();
      this.visible = false;
    }
  }

}
