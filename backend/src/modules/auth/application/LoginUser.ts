import { UnauthorizedError } from "../../../shared/domain/errors/DomainError";
import { UseCase } from "../../../shared/application/UseCase";
import { Email } from "../domain/Email";
import { UserRepository } from "../domain/UserRepository";
import { PasswordHasher } from "./ports/PasswordHasher";
import { TokenService } from "./ports/TokenService";
import { AuthResult, toUserDto } from "./UserDto";

export interface LoginUserInput {
  email: string;
  password: string;
}

export class LoginUser implements UseCase<LoginUserInput, AuthResult> {
  constructor(
    private readonly users: UserRepository,
    private readonly hasher: PasswordHasher,
    private readonly tokens: TokenService,
  ) {}

  async execute(input: LoginUserInput): Promise<AuthResult> {
    const user = await this.users.findByEmail(Email.create(input.email));
    const valid = user
      ? await this.hasher.compare(input.password, user.passwordHash)
      : false;

    if (!user || !valid) {
      // mismo mensaje en ambos casos: no revelamos si el email existe
      throw new UnauthorizedError("Credenciales incorrectas");
    }

    const token = this.tokens.sign({ userId: user.id, role: user.role });
    return { token, user: toUserDto(user) };
  }
}
