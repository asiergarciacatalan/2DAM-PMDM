import { Component, inject, OnInit, signal } from '@angular/core';
import { HttpServicio1 } from '../../../service/http-servicio1';
import { Interfaz1, RandomUser } from '../../../model/interfaz1';

@Component({
  selector: 'app-http-ejercicio1',
  imports: [],
  templateUrl: './http-ejercicio1.html',
  styleUrl: './http-ejercicio1.css',
})
export class HttpEjercicio1 implements OnInit {
  // Traemos el servicio con inject()
  servicio = inject(HttpServicio1);

  // Signal donde guardamos la respuesta de la API
  // Vale undefined hasta que llega la respuesta; los usuarios están en .results
  respuesta = signal<Interfaz1 | undefined>(undefined);

  // Usuario que se ve en el modal (null = modal cerrado)
  seleccionado = signal<RandomUser | null>(null);

  ngOnInit() {
    // subscribe() lanza la petición y, cuando llega la respuesta, la guardamos en el signal
    this.servicio.getUsuarios().subscribe({
      next: datos => this.respuesta.set(datos),
      error: error => console.error('Error al obtener usuarios:', error)
    });
  }

  abrirModal(usuario: RandomUser) {
    this.seleccionado.set(usuario);
  }

  cerrarModal() {
    this.seleccionado.set(null);
  }
}
