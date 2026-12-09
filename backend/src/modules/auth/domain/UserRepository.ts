import { Email } from "./Email";
import { Role } from "./Role";
import { User } from "./User";

export interface NewUser {
  email: Email;
  passwordHash: string;
  firstName: string;
  lastName: string;
  role: Role;
}

export interface UserRepository {
  findByEmail(email: Email): Promise<User | null>;
  findById(id: string): Promise<User | null>;
  create(data: NewUser): Promise<User>;
}
