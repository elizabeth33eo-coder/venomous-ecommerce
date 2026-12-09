import { Role } from "../domain/Role";
import { User } from "../domain/User";

export interface UserDto {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: Role;
}

export interface AuthResult {
  token: string;
  user: UserDto;
}

export function toUserDto(user: User): UserDto {
  return {
    id: user.id,
    email: user.email.value,
    firstName: user.firstName,
    lastName: user.lastName,
    role: user.role,
  };
}
