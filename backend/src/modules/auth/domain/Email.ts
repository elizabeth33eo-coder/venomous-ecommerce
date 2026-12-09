import { ValidationError } from "../../../shared/domain/errors/DomainError";

export class Email {
  private constructor(public readonly value: string) {}

  static create(raw: string): Email {
    const normalized = raw.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized)) {
      throw new ValidationError("Email inválido");
    }
    return new Email(normalized);
  }
}
