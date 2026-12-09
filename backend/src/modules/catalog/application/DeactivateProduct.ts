import { UseCase } from "../../../shared/application/UseCase";
import { NotFoundError } from "../../../shared/domain/errors/DomainError";
import { ProductRepository } from "../domain/ProductRepository";

export class DeactivateProduct implements UseCase<{ id: string }, void> {
  constructor(private readonly products: ProductRepository) {}

  async execute(input: { id: string }): Promise<void> {
    if (!(await this.products.deactivate(input.id))) {
      throw new NotFoundError("Producto no encontrado");
    }
  }
}
