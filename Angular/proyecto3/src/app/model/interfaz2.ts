// Forma de la respuesta de https://dummyjson.com/products
export interface Interfaz2 {
  products: Producto[];
  total: number;
  skip: number;
  limit: number;
}

// Cada producto que viene dentro de "products" (solo los campos que usamos)
export interface Producto {
  id: number;
  title: string;
  price: number;
  stock: number;
  thumbnail: string;
}
