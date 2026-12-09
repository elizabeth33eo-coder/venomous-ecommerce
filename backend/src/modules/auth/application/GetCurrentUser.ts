import { UnauthorizedError } from "../../../shared/domain/errors/DomainError";
import { UseCase } from "../../../shared/application/UseCase";
import { UserRepository } from "../domain/UserRepository";
import { toUserDto, UserDto } from "./UserDto";

export class GetCurrentUser implements UseCase<{ userId: string }, UserDto> {
  constructor(private readonly users: UserRepository) {}

  async execute(input: { userId: string }): Promise<UserDto> {
    const user = await this.users.findById(input.userId);
    if (!user) throw new UnauthorizedError("Usuario no encontrado");
    return toUserDto(user);
  }
}
