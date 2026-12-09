import { Entity } from "../../../shared/domain/Entity";
import { Email } from "./Email";
import { Role } from "./Role";

interface UserProps {
  id: string;
  email: Email;
  passwordHash: string;
  firstName: string;
  lastName: string;
  role: Role;
  createdAt: Date;
  updatedAt: Date;
}

export class User extends Entity<string> {
  readonly email: Email;
  readonly passwordHash: string;
  readonly firstName: string;
  readonly lastName: string;
  readonly role: Role;
  readonly createdAt: Date;
  readonly updatedAt: Date;

  constructor(props: UserProps) {
    super(props.id); // siempre primero
    this.email = props.email;
    this.passwordHash = props.passwordHash;
    this.firstName = props.firstName;
    this.lastName = props.lastName;
    this.role = props.role;
    this.createdAt = props.createdAt;
    this.updatedAt = props.updatedAt;
  }
}
