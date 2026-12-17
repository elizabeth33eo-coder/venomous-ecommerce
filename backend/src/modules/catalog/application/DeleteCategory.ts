import { UseCase } from "../../../shared/application/UseCase";
import {
  ConflictError,
  NotFoundError,
} from "../../../shared/domain/errors/DomainError";
import { CategoryRepository } from "../domain/CategoryRepository";
import { ProductRepository } from "../domain/ProductRepository";

export class DeleteCategory implements UseCase<{ id: string }, void> {
  constructor(
    private readonly categories: CategoryRepository,
    private readonly products: ProductRepository,
  ) {}

  async execute(input: { id: string }): Promise<void> {
    if (!(await this.categories.findById(input.id))) {
      throw new NotFoundError("Categoría no encontrada");
    }
    if (await this.products.existsByCategoryId(input.id)) {
      throw new ConflictError(
        "No se puede eliminar una categoría que tiene productos",
      );
    }
    await this.categories.delete(input.id);
  }
}
