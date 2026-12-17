import { UseCase } from "../../../shared/application/UseCase";
import {
  ConflictError,
  NotFoundError,
} from "../../../shared/domain/errors/DomainError";
import { slugify } from "../../../shared/domain/slugify";
import { CategoryRepository } from "../domain/CategoryRepository";
import { CategoryDto, toCategoryDto } from "./dtos";

export class UpdateCategory implements UseCase<
  { id: string; name: string },
  CategoryDto
> {
  constructor(private readonly categories: CategoryRepository) {}

  async execute(input: { id: string; name: string }): Promise<CategoryDto> {
    if (!(await this.categories.findById(input.id))) {
      throw new NotFoundError("Categoría no encontrada");
    }

    const name = input.name.trim();
    const slug = slugify(name);
    const sameSlug = await this.categories.findBySlug(slug);
    if (sameSlug && sameSlug.id !== input.id) {
      throw new ConflictError("Ya existe otra categoría con ese nombre");
    }

    const updated = await this.categories.update(input.id, { name, slug });
    if (!updated) throw new NotFoundError("Categoría no encontrada");
    return toCategoryDto(updated);
  }
}
