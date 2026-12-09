import { Entity } from "../../../shared/domain/Entity";

export class Category extends Entity<string> {
  constructor(
    id: string,
    public readonly name: string,
    public readonly slug: string,
  ) {
    super(id);
  }
}
