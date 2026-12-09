import { UseCase } from "../../../shared/application/UseCase";
import { CategoryRepository } from "../../auth/domain/CategoryRepository";
import { CategoryDto, toCategoryDto } from "./dtos";

export class ListCategories implements UseCase<void, CategoryDto[]> {
  constructor(private readonly categories: CategoryRepository) {}

  async execute(): Promise<CategoryDto[]> {
    return (await this.categories.findAll()).map(toCategoryDto);
  }
}
