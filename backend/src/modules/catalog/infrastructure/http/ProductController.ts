import { Request, Response } from "express";
import { CreateProduct } from "../../application/CreateProduct";
import { DeactivateProduct } from "../../application/DeactivateProduct";
import { GetProduct } from "../../application/GetProduct";
import { ListProducts } from "../../application/ListProducts";
import { UpdateProduct } from "../../application/UpdateProduct";

export class ProductController {
  constructor(
    private readonly listProducts: ListProducts,
    private readonly getProduct: GetProduct,
    private readonly createProduct: CreateProduct,
    private readonly updateProduct: UpdateProduct,
    private readonly deactivateProduct: DeactivateProduct,
  ) {}

  // res.locals.query y res.locals.params los deja listos el middleware `validate`
  list = async (_req: Request, res: Response) => {
    res.status(200).json(await this.listProducts.execute(res.locals.query));
  };

  getOne = async (_req: Request, res: Response) => {
    res
      .status(200)
      .json(await this.getProduct.execute({ id: res.locals.params.id }));
  };

  create = async (req: Request, res: Response) => {
    res.status(201).json(await this.createProduct.execute(req.body));
  };

  update = async (req: Request, res: Response) => {
    res.status(200).json(
      await this.updateProduct.execute({
        ...req.body,
        id: res.locals.params.id,
      }),
    );
  };

  remove = async (_req: Request, res: Response) => {
    await this.deactivateProduct.execute({ id: res.locals.params.id });
    res.status(204).send();
  };
}
