import { UseCase } from "../../../shared/application/UseCase";
import { ConflictError } from "../../../shared/domain/errors/DomainError";
import { slugify } from "../../../shared/domain/slugify";
import { CategoryRepository } from "../../catalog/domain/CategoryRepository";
import { CategoryDto, toCategoryDto } from "../../catalog/application/dtos";

export class CreateCategory implements UseCase<{ name: string }, CategoryDto> {
  constructor(private readonly categories: CategoryRepository) {}

  async execute(input: { name: string }): Promise<CategoryDto> {
    const name = input.name.trim();
    const slug = slugify(name);

    if (await this.categories.existsBySlug(slug)) {
      throw new ConflictError("La categoría ya existe");
    }
    return toCategoryDto(await this.categories.create({ name, slug }));
  }
}
