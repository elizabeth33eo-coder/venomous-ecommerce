import { Category } from "../domain/Category";
import { Product } from "../domain/Product";

export interface CategoryDto {
  id: string;
  name: string;
  slug: string;
}

export interface ProductDto {
  id: string;
  name: string;
  slug: string;
  description: string;
  priceInCents: number;
  stock: number;
  images: string[];
  categoryId: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export const toCategoryDto = (c: Category): CategoryDto => ({
  id: c.id,
  name: c.name,
  slug: c.slug,
});

export const toProductDto = (p: Product): ProductDto => ({
  id: p.id,
  name: p.name,
  slug: p.slug,
  description: p.description,
  priceInCents: p.price.inCents,
  stock: p.stock,
  images: p.images,
  categoryId: p.categoryId,
  isActive: p.isActive,
  createdAt: p.createdAt,
  updatedAt: p.updatedAt,
});
