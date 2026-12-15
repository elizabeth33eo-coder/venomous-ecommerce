export interface Product {
  id: string;
  name: string;
  description: string;
  priceInCents: number;
  stock: number;
  categoryId: string;
  images?: string[];
  isActive: boolean;
}

export interface Category {
  id: string;
  name: string;
}

export interface ApiResponse<T> {
  data: T;
  page?: number;
  totalPages?: number;
}