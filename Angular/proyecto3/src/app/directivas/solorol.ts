import { Directive, effect, inject, Input, signal, TemplateRef, ViewContainerRef } from '@angular/core';
import { AuthService } from '../service/auth-service';

// Ejercicio 10: muestra el contenido solo si el usuario tiene uno de los roles de la lista.
// Uso: <button *appSoloRol="['profesor', 'admin']">Editar</button>
@Directive({
  selector: '[appSoloRol]',
})
export class SoloRol {

  private tpl = inject(TemplateRef);       // el molde (lo que lleva el *)
  private vcr = inject(ViewContainerRef);  // el hueco donde se pinta
  private auth = inject(AuthService);      // aquí está el rol del usuario

  // Los roles que pueden ver el contenido
  private roles = signal<string[]>([]);

  @Input() set appSoloRol(roles: string[]) {
    this.roles.set(roles);
  }

  constructor() {
    // effect: se vuelve a ejecutar solo cada vez que cambia el rol del usuario
    effect(() => {
      this.vcr.clear();
      if (this.roles().includes(this.auth.rol())) {
        this.vcr.createEmbeddedView(this.tpl);
      }
    });
  }

}
