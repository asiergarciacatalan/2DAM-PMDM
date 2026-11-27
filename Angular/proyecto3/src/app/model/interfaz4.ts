// Forma de la respuesta de https://randomuser.me/api
export interface Interfaz4 {
  results: Usuario[];
}

// Cada usuario (solo los campos que usamos en el listado y en el detalle)
export interface Usuario {
  login: { uuid: string };   // id único del usuario: lo pasamos como parámetro en la url
  gender: string;
  name: { title: string; first: string; last: string };
  email: string;
  phone: string;
  cell: string;
  nat: string;
  dob: { age: number };
  location: {
    city: string;
    state: string;
    country: string;
    coordinates: { latitude: string; longitude: string }; // para el mapa (tarea voluntaria)
  };
  picture: { large: string; medium: string; thumbnail: string };
}
