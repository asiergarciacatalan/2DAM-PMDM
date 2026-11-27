// Forma de la respuesta de https://dummyjson.com/products
export interface Interfaz3 {
  products: ProductoCard[];
  total: number;
  skip: number;
  limit: number;
}

// Campos del producto que usamos en las tarjetas
export interface ProductoCard {
  id: number;
  title: string;
  description: string;
  thumbnail: string;
}
