export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Producto 01",
    price: 25000,
    image: "https://placehold.co/600x600/111111/FFFFFF?text=VENOMOUS+01",
    description: "Un producto exclusivo de nuestra colección VENOMOUS.",
  },
  {
    id: 2,
    name: "Producto 02",
    price: 32000,
    image: "https://placehold.co/600x600/111111/FFFFFF?text=VENOMOUS+02",
    description: "Diseño y personalidad en un solo producto.",
  },
  {
    id: 3,
    name: "Producto 03",
    price: 18000,
    image: "https://placehold.co/600x600/111111/FFFFFF?text=VENOMOUS+03",
    description: "Descubrí otro integrante de nuestra colección.",
  },
  {
    id: 4,
    name: "Producto 04",
    price: 45000,
    image: "https://placehold.co/600x600/111111/FFFFFF?text=VENOMOUS+04",
    description: "Una propuesta diferente para quienes buscan destacar.",
  },
];