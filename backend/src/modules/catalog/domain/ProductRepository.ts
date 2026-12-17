import { Money } from "../../../shared/domain/Money";
import { Product } from "../../catalog/domain/Product";

export interface ProductData {
  name: string;
  slug: string;
  description: string;
  price: Money;
  stock: number;
  images: string[];
  categoryId: string;
  isActive: boolean;
}

export interface ProductSearch {
  q?: string;
  categoryId?: string;
  page: number;
  limit: number;
}

export interface ProductRepository {
  search(params: ProductSearch): Promise<{ items: Product[]; total: number }>;
  findById(id: string): Promise<Product | null>;
  findBySlug(slug: string): Promise<Product | null>;
  create(data: ProductData): Promise<Product>;
  update(id: string, data: ProductData): Promise<Product | null>;
  deactivate(id: string): Promise<boolean>;
  existsByCategoryId(categoryId: string): Promise<boolean>;
}
