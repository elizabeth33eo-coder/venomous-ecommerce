import { ValidationError } from "./errors/DomainError";

export class Money {
  private constructor(private readonly cents: number) {}

  static fromCents(cents: number): Money {
    if (!Number.isInteger(cents) || cents < 0) {
      throw new ValidationError(
        "El monto debe ser un entero en centavos, mayor o igual a 0",
      );
    }
    return new Money(cents);
  }

  static zero(): Money {
    return new Money(0);
  }

  get inCents(): number {
    return this.cents;
  }

  add(other: Money): Money {
    return new Money(this.cents + other.cents);
  }

  multiply(quantity: number): Money {
    if (!Number.isInteger(quantity) || quantity < 0) {
      throw new ValidationError(
        "La cantidad debe ser un entero mayor o igual a 0",
      );
    }
    return new Money(this.cents * quantity);
  }

  equals(other: Money): boolean {
    return this.cents === other.cents;
  }
}
