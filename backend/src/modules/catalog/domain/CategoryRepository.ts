import { Category } from "../../catalog/domain/Category";

export interface CategoryRepository {
  findAll(): Promise<Category[]>;
  findById(id: string): Promise<Category | null>;
  existsBySlug(slug: string): Promise<boolean>;
  create(data: { name: string; slug: string }): Promise<Category>;
}
