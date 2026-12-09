import { UseCase } from "../../../shared/application/UseCase";
import { Money } from "../../../shared/domain/Money";
import {
  ConflictError,
  NotFoundError,
} from "../../../shared/domain/errors/DomainError";
import { slugify } from "../../../shared/domain/slugify";
import { CategoryRepository } from "../domain/CategoryRepository";
import { ProductRepository } from "../domain/ProductRepository";
import { ProductDto, toProductDto } from "./dtos";

export interface CreateProductInput {
  name: string;
  description: string;
  priceInCents: number;
  stock: number;
  categoryId: string;
  images: string[];
}

export class CreateProduct implements UseCase<CreateProductInput, ProductDto> {
  constructor(
    private readonly products: ProductRepository,
    private readonly categories: CategoryRepository,
  ) {}

  async execute(input: CreateProductInput): Promise<ProductDto> {
    if (!(await this.categories.findById(input.categoryId))) {
      throw new NotFoundError("La categoría no existe");
    }

    const slug = slugify(input.name);
    if (await this.products.findBySlug(slug)) {
      throw new ConflictError("Ya existe un producto con ese nombre");
    }

    const product = await this.products.create({
      name: input.name.trim(),
      slug,
      description: input.description.trim(),
      price: Money.fromCents(input.priceInCents),
      stock: input.stock,
      images: input.images,
      categoryId: input.categoryId,
      isActive: true,
    });
    return toProductDto(product);
  }
}
