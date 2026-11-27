import { Component, computed, inject, input } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-http-detalle-map',
  imports: [],
  templateUrl: './http-detalle-map.html',
  styleUrl: './http-detalle-map.css',
})
export class HttpDetalleMap {
  private sanitizer = inject(DomSanitizer);

  lat = input<string>();
  lng = input<string>();

  // URL del mapa de OpenStreetMap con un marcador en (lat, lng)
  mapUrl = computed<SafeResourceUrl | null>(() => {
    const lat = this.lat();
    const lng = this.lng();

    if (!lat || !lng) return null;

    const latVal = Number(lat);
    const lngVal = Number(lng);

    if (isNaN(latVal) || isNaN(lngVal)) {
      return null;
    }

    const delta = 0.08; // Nivel de zoom aproximado

    const bbox = `${lngVal - delta},${latVal - delta},${lngVal + delta},${latVal + delta}`;
    const url = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${latVal},${lngVal}`;

    // Angular bloquea URLs externas en el src de un iframe: le indicamos que esta es segura
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  });
}
