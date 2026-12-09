import { ValidationError } from "./errors/DomainError";

export function slugify(text: string): string {
  const slug = text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // saca tildes
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  if (!slug)
    throw new ValidationError("El nombre debe contener letras o números");
  return slug;
}
