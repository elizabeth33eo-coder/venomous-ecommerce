import { RequestHandler } from "express";
import { ZodType } from "zod";
import { ValidationError } from "../../domain/errors/DomainError";

type Source = "body" | "query" | "params";

export const validate =
  (schema: ZodType, source: Source = "body"): RequestHandler =>
  (req, res, next) => {
    const result = schema.safeParse(req[source]);

    if (!result.success) {
      const details = result.error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      }));
      return next(new ValidationError("Datos de entrada inválidos", details));
    }

    if (source === "body") {
      req.body = result.data;
    } else {
      res.locals[source] = result.data;
    }
    next();
  };
