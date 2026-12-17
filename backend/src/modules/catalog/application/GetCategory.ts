import { UseCase } from "../../../shared/application/UseCase";
import { NotFoundError } from "../../../shared/domain/errors/DomainError";
import { CategoryRepository } from "../domain/CategoryRepository";
import { CategoryDto, toCategoryDto } from "./dtos";

export class GetCategory implements UseCase<{ id: string }, CategoryDto> {
  constructor(private readonly categories: CategoryRepository) {}

  async execute(input: { id: string }): Promise<CategoryDto> {
    const category = await this.categories.findById(input.id);
    if (!category) throw new NotFoundError("Categoría no encontrada");
    return toCategoryDto(category);
  }
}
