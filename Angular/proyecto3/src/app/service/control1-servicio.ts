import { Injectable } from '@angular/core';
import { Tarea } from '../pages/Controles/control1/control1';

@Injectable({
  providedIn: 'root'
})
export class Control1Servicio {
  // Aquí se GUARDA la lista. Empieza vacía.
  private listadoTareas: Tarea[] = [];

  // Método que tiene TODAS las tareas dentro
  obtenerTareas(): Tarea[] {
    // Solo la rellenamos la PRIMERA vez (cuando está vacía).
    // Las siguientes veces devuelve la que ya está guardada, con tus cambios.
    if (this.listadoTareas.length === 0) {
      this.listadoTareas = [
        {
          nombre: 'Social Media API',
          descripcion: 'API para conectar con redes sociales',
          estado: 'In Progress',
          cumplido: 60,
          img: 'https://raw.githubusercontent.com/Loopple/loopple-public-assets/main/riva-dashboard-tailwind/img/img-49-new.jpg',
        },
        {
          nombre: 'Geolocation App',
          descripcion: 'App que muestra tu ubicación en el mapa',
          estado: 'Under Review',
          cumplido: 20,
          img: 'https://raw.githubusercontent.com/Loopple/loopple-public-assets/main/riva-dashboard-tailwind/img/img-40-new.jpg',
        },
        {
          nombre: 'iOS Login',
          descripcion: 'Pantalla de inicio de sesión para iPhone',
          estado: 'In Progress',
          cumplido: 70,
          img: 'https://raw.githubusercontent.com/Loopple/loopple-public-assets/main/riva-dashboard-tailwind/img/img-39-new.jpg',
        },
        {
          nombre: 'Axios Menu',
          descripcion: 'Menú que carga datos con Axios',
          estado: 'Done',
          cumplido: 100,
          img: 'https://raw.githubusercontent.com/Loopple/loopple-public-assets/main/riva-dashboard-tailwind/img/img-47-new.jpg',
        },
        {
          nombre: 'Resto Aperto',
          descripcion: 'Web de reservas para un restaurante',
          estado: 'Postponed',
          cumplido: 10,
          img: 'https://raw.githubusercontent.com/Loopple/loopple-public-assets/main/riva-dashboard-tailwind/img/img-48-new.jpg',
        },
      ];
    }
    return this.listadoTareas;
  }

  // Suma 10% sin pasar de 100
  sumarProgreso(tarea: Tarea) {
    if (tarea.cumplido < 100) {
      tarea.cumplido = tarea.cumplido + 10;
    }
  }

  // Resta 10% sin bajar de 0
  restarProgreso(tarea: Tarea) {
    if (tarea.cumplido > 0) {
      tarea.cumplido = tarea.cumplido - 10;
    }
  }
}
