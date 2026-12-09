import jwt, { type SignOptions } from "jsonwebtoken";
import { UnauthorizedError } from "../../../../shared/domain/errors/DomainError";
import {
  TokenPayload,
  TokenService,
} from "../../application/ports/TokenService";
import { isRole } from "../../domain/Role";

export class JwtTokenService implements TokenService {
  constructor(
    private readonly secret: string,
    private readonly expiresIn: string,
  ) {}

  sign(payload: TokenPayload): string {
    return jwt.sign({ role: payload.role }, this.secret, {
      subject: payload.userId,
      expiresIn: this.expiresIn as SignOptions["expiresIn"],
    });
  }

  verify(token: string): TokenPayload {
    try {
      const decoded = jwt.verify(token, this.secret);
      if (
        typeof decoded === "string" ||
        !decoded.sub ||
        !isRole(decoded.role)
      ) {
        throw new UnauthorizedError("Token inválido");
      }
      return { userId: decoded.sub, role: decoded.role };
    } catch (error) {
      if (error instanceof UnauthorizedError) throw error;
      throw new UnauthorizedError("Token inválido o expirado");
    }
  }
}
