// Forma de la respuesta de https://randomuser.me/api
export interface Interfaz1 {
  results: RandomUser[];
}

// Cada usuario que viene dentro de "results"
export interface RandomUser {
  gender: string;
  name: {
    title: string;
    first: string;
    last: string;
  };
  email: string;
  phone: string;
  picture: {
    large: string;
  };
  nat: string;
}

// Usuario de https://jsonplaceholder.typicode.com/users
export interface Apiuser {
  id: number,
  name: string,
  username: string,
  email: string,
  address: object,
  phone: string,
  website: string,
  company: object
}
