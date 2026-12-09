export abstract class Entity<TId = string> {
  constructor(public readonly id: TId) {}

  equals(other: Entity<TId>): boolean {
    return this.id === other.id;
  }
}
