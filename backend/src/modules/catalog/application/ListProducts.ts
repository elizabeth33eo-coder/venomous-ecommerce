import { Paginated, toPaginated } from "../../../shared/application/Paginated";
import { UseCase } from "../../../shared/application/UseCase";
import { ProductRepository } from "../../auth/domain/ProductRepository";
import { ProductDto, toProductDto } from "./dtos";

export interface ListProductsInput {
  q?: string;
  categoryId: string;
  page: number;
  limit: number;
}

export class ListProducts implements UseCase<
  ListProductsInput,
  Paginated<ProductDto>
> {
  constructor(private readonly products: ProductRepository) {}

  async execute(input: ListProductsInput): Promise<Paginated<ProductDto>> {
    const { items, total } = await this.products.search(input);
    return toPaginated(items.map(toProductDto), input.page, input.limit, total);
  }
}
