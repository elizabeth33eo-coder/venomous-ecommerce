import { RequestHandler, Router } from "express";
import { validate } from "../../../../shared/infrastructure/http/validate.middleware";
import { AuthController } from "./AuthController";
import { loginSchema, registerSchema } from "./auth.schemas";

export function createAuthRouter(
  controller: AuthController,
  authenticate: RequestHandler,
): Router {
  const router = Router();
  router.post("/register", validate(registerSchema), controller.register);
  router.post("/login", validate(loginSchema), controller.login);
  router.get("/me", authenticate, controller.me);
  return router;
}
