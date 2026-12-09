import { RequestHandler } from "express";
import { UnauthorizedError } from "../../../../shared/domain/errors/DomainError";
import { TokenService } from "../../application/ports/TokenService";

export const createAuthenticate =
  (tokens: TokenService): RequestHandler =>
  (req, res, next) => {
    const header = req.headers.authorization;
    if (!header?.startsWith("Bearer ")) {
      throw new UnauthorizedError("Falta el token de autenticación");
    }
    res.locals.auth = tokens.verify(header.slice("Bearer ".length));
    next();
  };
