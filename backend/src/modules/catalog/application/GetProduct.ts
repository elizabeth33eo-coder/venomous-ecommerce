import { UseCase } from "../../../shared/application/UseCase";
import { NotFoundError } from "../../../shared/domain/errors/DomainError";
import { ProductRepository } from "../../auth/domain/ProductRepository";
import { ProductDto, toProductDto } from "./dtos";

export class GetProduct implements UseCase<{ id: string }, ProductDto> {
  constructor(private readonly products: ProductRepository) {}

  async execute(input: { id: string }): Promise<ProductDto> {
    const product = await this.products.findById(input.id);
    if (!product || !product.isActive)
      throw new NotFoundError("Producto no encontrado");
    return toProductDto(product);
  }
}
