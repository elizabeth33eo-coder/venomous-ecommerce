import { Request, Response } from "express";
import { CreateCategory } from "../../../catalog/application/CreateCategory";
import { ListCategories } from "../../../catalog/application/ListCategories";

export class CategoryController {
  constructor(
    private readonly listCategories: ListCategories,
    private readonly createCategory: CreateCategory,
  ) {}

  list = async (_req: Request, res: Response) => {
    res.status(200).json(await this.listCategories.execute());
  };

  create = async (req: Request, res: Response) => {
    res.status(201).json(await this.createCategory.execute(req.body));
  };
}
