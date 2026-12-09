import { ConflictError } from "../../../shared/domain/errors/DomainError";
import { UseCase } from "../../../shared/application/UseCase";
import { Email } from "../domain/Email";
import { UserRepository } from "../domain/UserRepository";
import { PasswordHasher } from "./ports/PasswordHasher";
import { TokenService } from "./ports/TokenService";
import { AuthResult, toUserDto } from "./UserDto";

export interface RegisterUserInput {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

export class RegisterUser implements UseCase<RegisterUserInput, AuthResult> {
  constructor(
    private readonly users: UserRepository,
    private readonly hasher: PasswordHasher,
    private readonly tokens: TokenService,
  ) {}

  async execute(input: RegisterUserInput): Promise<AuthResult> {
    const email = Email.create(input.email);

    if (await this.users.findByEmail(email)) {
      throw new ConflictError("El email ya está registrado");
    }

    const passwordHash = await this.hasher.hash(input.password);
    const user = await this.users.create({
      email,
      passwordHash,
      firstName: input.firstName.trim(),
      lastName: input.lastName.trim(),
      role: "customer", // el plan: todo registro es customer
    });

    const token = this.tokens.sign({ userId: user.id, role: user.role });
    return { token, user: toUserDto(user) };
  }
}
