import { Component, inject } from '@angular/core';
import { SoloRol } from '../../../directivas/solorol';
import { AuthService, Rol } from '../../../service/auth-service';

// Ejercicio 10: *appSoloRol muestra contenido según el rol del usuario (con parte else)
@Component({
  selector: 'app-directiva10',
  imports: [SoloRol],
  templateUrl: './directiva10.html',
  styleUrl: './directiva10.css',
})
export class Directiva10 {
  auth = inject(AuthService);
  roles: Rol[] = ['alumno', 'profesor', 'admin'];

  cambiarRol(event: Event) {
    this.auth.cambiarRol((event.target as HTMLSelectElement).value as Rol);
  }
}
