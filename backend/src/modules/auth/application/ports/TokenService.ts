import { Role } from "../../domain/Role";

export interface TokenPayload {
  userId: string;
  role: Role;
}

export interface TokenService {
  sign(payload: TokenPayload): string;
  verify(token: string): TokenPayload; //lanza Unauthorized si es inválido
}
