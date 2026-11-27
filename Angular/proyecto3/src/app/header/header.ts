import { Component, EventEmitter, inject, Output } from '@angular/core';
import { BuscadorServicio } from '../service/buscador-servicio';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  @Output() toggleSideMenu = new EventEmitter<void>();

  // Traemos el servicio del buscador con inject()
  buscador = inject(BuscadorServicio);

  // Cada vez que se escribe, guardamos el texto en el servicio
  buscar(event: Event) {
    const input = event.target as HTMLInputElement;
    this.buscador.texto.set(input.value);
  }
}
