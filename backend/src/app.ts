import express from "express";
import type { Container } from "./config/container";
import {
  errorHandler,
  notFoundHandler,
} from "./shared/infrastructure/http/errorHandler.middleware";

export function createApp(container: Container) {
  const app = express();
  app.use(express.json());

  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok" });
  });

  app.use("/api/auth", container.authRouter);
  app.use("/api/categories", container.categoryRouter);
  app.use("/api/products", container.productRouter);

  app.use(notFoundHandler); // ruta inexistente → 404
  app.use(errorHandler); // siempre al final

  return app;
}
