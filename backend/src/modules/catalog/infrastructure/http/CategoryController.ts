import { Request, Response } from "express";
import { CreateCategory } from "../../application/CreateCategory";
import { DeleteCategory } from "../../application/DeleteCategory";
import { GetCategory } from "../../application/GetCategory";
import { ListCategories } from "../../application/ListCategories";
import { UpdateCategory } from "../../application/UpdateCategory";

export class CategoryController {
  constructor(
    private readonly listCategories: ListCategories,
    private readonly createCategory: CreateCategory,
    private readonly getCategory: GetCategory,
    private readonly updateCategory: UpdateCategory,
    private readonly deleteCategory: DeleteCategory,
  ) {}

  list = async (_req: Request, res: Response) => {
    res.status(200).json(await this.listCategories.execute());
  };

  create = async (req: Request, res: Response) => {
    res.status(201).json(await this.createCategory.execute(req.body));
  };

  getOne = async (_req: Request, res: Response) => {
    res
      .status(200)
      .json(await this.getCategory.execute({ id: res.locals.params.id }));
  };

  update = async (req: Request, res: Response) => {
    res
      .status(200)
      .json(
        await this.updateCategory.execute({
          id: res.locals.params.id,
          name: req.body.name,
        }),
      );
  };

  remove = async (_req: Request, res: Response) => {
    await this.deleteCategory.execute({ id: res.locals.params.id });
    res.status(204).send();
  };
}
