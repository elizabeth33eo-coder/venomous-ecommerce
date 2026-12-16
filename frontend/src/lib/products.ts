import axios from "axios";

export interface Product {
  id: string;
  name: string;
  description: string;
  priceInCents: number;
  stock: number;
  images: string[];
  categoryId: string;
}

interface PaginatedResponse<T> {
  data: T[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

interface ApiErrorResponse {
  error?: {
    message?: string;
  };
}

const api = axios.create({ baseURL: process.env.API_URL ?? "http://localhost:3000/api" });

export async function listProducts(): Promise<Product[]> {
  const response = await api.get<PaginatedResponse<Product>>("/products", {
    params: { page: 1, limit: 50 },
  });
  return response.data.data;
}

export async function getProduct(id: string): Promise<Product> {
  const response = await api.get<Product>(`/products/${id}`);
  return response.data;
}

export function getProductErrorMessage(error: unknown): string {
  if (axios.isAxiosError<ApiErrorResponse>(error)) {
    return (
      error.response?.data?.error?.message ??
      "No se pudo conectar con el catálogo. Intentá nuevamente."
    );
  }

  return "Ocurrió un error inesperado al cargar el producto.";
}

export function formatPrice(priceInCents: number): string {
  return (priceInCents / 100).toLocaleString("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 2,
  });
}
