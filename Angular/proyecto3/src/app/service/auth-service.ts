import { Injectable, signal } from '@angular/core';

export type Rol = 'alumno' | 'profesor' | 'admin';

// Servicio con el usuario actual. Usamos una signal para que, si cambia el rol,
// las directivas que dependen de él (*appSoloRol) se actualicen solas.
@Injectable({
  providedIn: 'root'
})
export class AuthService {

  rol = signal<Rol>('profesor');

  cambiarRol(nuevo: Rol) {
    this.rol.set(nuevo);
  }

}
