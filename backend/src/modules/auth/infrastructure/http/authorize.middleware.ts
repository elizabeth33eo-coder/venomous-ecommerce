import { RequestHandler } from "express";
import {
  ForbiddenError,
  UnauthorizedError,
} from "../../../../shared/domain/errors/DomainError";
import { Role } from "../../domain/Role";

export const authorize =
  (...allowed: Role[]): RequestHandler =>
  (_req, res, next) => {
    const auth = res.locals.auth;
    if (!auth) throw new UnauthorizedError();
    if (!allowed.includes(auth.role)) throw new ForbiddenError();
    next();
  };
