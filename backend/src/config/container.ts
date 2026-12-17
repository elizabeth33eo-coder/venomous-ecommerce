import { GetCurrentUser } from "../modules/auth/application/GetCurrentUser";
import { LoginUser } from "../modules/auth/application/LoginUser";
import { RegisterUser } from "../modules/auth/application/RegisterUser";
import { AuthController } from "../modules/auth/infrastructure/http/AuthController";
import { createAuthRouter } from "../modules/auth/infrastructure/http/auth.routes";
import { createAuthenticate } from "../modules/auth/infrastructure/http/authenticate.middleware";
import { authorize } from "../modules/auth/infrastructure/http/authorize.middleware";
import { MongoUserRepository } from "../modules/auth/infrastructure/persistence/MongoUserRepository";
import { BcryptPasswordHasher } from "../modules/auth/infrastructure/security/BcryptPasswordHasher";
import { JwtTokenService } from "../modules/auth/infrastructure/security/JwtTokenService";
import { env } from "./env";
import { CreateCategory } from "../modules/catalog/application/CreateCategory";
import { CreateProduct } from "../modules/catalog/application/CreateProduct";
import { DeactivateProduct } from "../modules/catalog/application/DeactivateProduct";
import { GetProduct } from "../modules/catalog/application/GetProduct";
import { ListCategories } from "../modules/catalog/application/ListCategories";
import { ListProducts } from "../modules/catalog/application/ListProducts";
import { UpdateProduct } from "../modules/catalog/application/UpdateProduct";
import { GetCategory } from "../modules/catalog/application/GetCategory";
import { UpdateCategory } from "../modules/catalog/application/UpdateCategory";
import { DeleteCategory } from "../modules/catalog/application/DeleteCategory";
import {
  createCategoryRouter,
  createProductRouter,
} from "../modules/catalog/infrastructure/http/catalog.routes";
import { CategoryController } from "../modules/catalog/infrastructure/http/CategoryController";
import { ProductController } from "../modules/catalog/infrastructure/http/ProductController";
import { MongoCategoryRepository } from "../modules/catalog/infrastructure/persistence/MongoCategoryRepository";
import { MongoProductRepository } from "../modules/catalog/infrastructure/persistence/MongoProductRepository";

export function buildContainer() {
  // adaptadores
  const userRepository = new MongoUserRepository();
  const passwordHasher = new BcryptPasswordHasher();
  const tokenService = new JwtTokenService(env.JWT_SECRET, env.JWT_EXPIRES_IN);

  // middlewares compartidos por todos los módulos
  const authenticate = createAuthenticate(tokenService);
  const requireAdmin = authorize("admin");

  // auth
  const authController = new AuthController(
    new RegisterUser(userRepository, passwordHasher, tokenService),
    new LoginUser(userRepository, passwordHasher, tokenService),
    new GetCurrentUser(userRepository),
  );
  const authRouter = createAuthRouter(authController, authenticate);

  // catalog
  const categoryRepository = new MongoCategoryRepository();
  const productRepository = new MongoProductRepository();

  const categoryController = new CategoryController(
    new ListCategories(categoryRepository),
    new CreateCategory(categoryRepository),
    new GetCategory(categoryRepository),
    new UpdateCategory(categoryRepository),
    new DeleteCategory(categoryRepository, productRepository),
  );

  const productController = new ProductController(
    new ListProducts(productRepository),
    new GetProduct(productRepository),
    new CreateProduct(productRepository, categoryRepository),
    new UpdateProduct(productRepository, categoryRepository),
    new DeactivateProduct(productRepository),
  );
  const categoryRouter = createCategoryRouter(
    categoryController,
    authenticate,
    requireAdmin,
  );
  const productRouter = createProductRouter(
    productController,
    authenticate,
    requireAdmin,
  );

  return {
    authRouter,
    categoryRouter,
    productRouter,
    authenticate,
    requireAdmin,
  };
}

export type Container = ReturnType<typeof buildContainer>;
