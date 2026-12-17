import { RequestHandler, Router } from "express";
import { idParamsSchema } from "../../../../shared/infrastructure/http/schemas";
import { validate } from "../../../../shared/infrastructure/http/validate.middleware";
import { CategoryController } from "./CategoryController";
import { ProductController } from "./ProductController";
import {
  createCategorySchema,
  createProductSchema,
  listProductsQuerySchema,
  updateProductSchema,
} from "./catalog.schemas";

export function createCategoryRouter(
  controller: CategoryController,
  authenticate: RequestHandler,
  requireAdmin: RequestHandler,
): Router {
  const router = Router();
  router.get("/", controller.list);
  router.post(
    "/",
    authenticate,
    requireAdmin,
    validate(createCategorySchema),
    controller.create,
  );
  router.get("/:id", validate(idParamsSchema, "params"), controller.getOne);
  router.put(
    "/:id",
    authenticate,
    requireAdmin,
    validate(idParamsSchema, "params"),
    validate(createCategorySchema),
    controller.update,
  );
  router.delete(
    "/:id",
    authenticate,
    requireAdmin,
    validate(idParamsSchema, "params"),
    controller.remove,
  );
  return router;
}

export function createProductRouter(
  controller: ProductController,
  authenticate: RequestHandler,
  requireAdmin: RequestHandler,
): Router {
  const router = Router();
  router.get("/", validate(listProductsQuerySchema, "query"), controller.list);
  router.get("/:id", validate(idParamsSchema, "params"), controller.getOne);
  router.post(
    "/",
    authenticate,
    requireAdmin,
    validate(createProductSchema),
    controller.create,
  );
  router.put(
    "/:id",
    authenticate,
    requireAdmin,
    validate(idParamsSchema, "params"),
    validate(updateProductSchema),
    controller.update,
  );
  router.delete(
    "/:id",
    authenticate,
    requireAdmin,
    validate(idParamsSchema, "params"),
    controller.remove,
  );
  return router;
}
