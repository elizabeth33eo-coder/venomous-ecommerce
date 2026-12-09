export class DomainError extends Error {
  constructor(
    message: string,
    public readonly code: string,
    public readonly details?: unknown[],
  ) {
    super(message);
    this.name = new.target.name;
  }
}

export class ValidationError extends DomainError {
  constructor(message = "Datos inválidos", details?: unknown[]) {
    super(message, "VALIDATION_ERROR", details);
  }
}

export class UnauthorizedError extends DomainError {
  constructor(message = "No autenticado") {
    super(message, "UNAUTHORIZED");
  }
}

export class ForbiddenError extends DomainError {
  constructor(message = "No tienes permisos para esta acción") {
    super(message, "FORBIDDEN");
  }
}

export class NotFoundError extends DomainError {
  constructor(message = "Recurso no encontrado") {
    super(message, "NOT_FOUND");
  }
}

export class ConflictError extends DomainError {
  constructor(message = "Conflicto con el estado actual", details?: unknown[]) {
    super(message, "CONFLICT", details);
  }
}

export class UnprocessableError extends DomainError {
  constructor(message = "No se puede procesar la petición") {
    super(message, "UNPROCESSABLE", undefined);
  }
}
