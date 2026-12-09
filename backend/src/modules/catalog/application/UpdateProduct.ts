import { UseCase } from "../../../shared/application/UseCase";
import { Money } from "../../../shared/domain/Money";
import {
  ConflictError,
  NotFoundError,
} from "../../../shared/domain/errors/DomainError";
import { slugify } from "../../../shared/domain/slugify";
import { CategoryRepository } from "../../auth/domain/CategoryRepository";
import { ProductRepository } from "../../auth/domain/ProductRepository";
import { CreateProductInput } from "./CreateProduct";
import { ProductDto, toProductDto } from "./dtos";

export interface UpdateProductInput extends CreateProductInput {
  id: string;
  isActive: boolean;
}

export class UpdateProduct implements UseCase<UpdateProductInput, ProductDto> {
  constructor(
    private readonly products: ProductRepository,
    private readonly categories: CategoryRepository,
  ) {}

  async execute(input: UpdateProductInput): Promise<ProductDto> {
    if (!(await this.products.findById(input.id))) {
      throw new NotFoundError("Producto no encontrado");
    }
    if (!(await this.categories.findById(input.categoryId))) {
      throw new NotFoundError("La categoría no existe");
    }

    const slug = slugify(input.name);
    const sameSlug = await this.products.findBySlug(slug);
    if (sameSlug && sameSlug.id !== input.id) {
      throw new ConflictError("Ya existe otro producto con ese nombre");
    }

    const updated = await this.products.update(input.id, {
      name: input.name.trim(),
      slug,
      description: input.description.trim(),
      price: Money.fromCents(input.priceInCents),
      stock: input.stock,
      images: input.images,
      categoryId: input.categoryId,
      isActive: input.isActive,
    });
    if (!updated) throw new NotFoundError("Producto no encontrado");
    return toProductDto(updated);
  }
}
