import { Entity } from "../../../shared/domain/Entity";
import { Money } from "../../../shared/domain/Money";

interface ProductProps {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: Money;
  stock: number;
  images: string[];
  categoryId: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export class Product extends Entity<string> {
  readonly name: string;
  readonly slug: string;
  readonly description: string;
  readonly price: Money;
  readonly stock: number;
  readonly images: string[];
  readonly categoryId: string;
  readonly isActive: boolean;
  readonly createdAt: Date;
  readonly updatedAt: Date;

  constructor(props: ProductProps) {
    super(props.id);
    this.name = props.name;
    this.slug = props.slug;
    this.description = props.description;
    this.price = props.price;
    this.stock = props.stock;
    this.images = props.images;
    this.categoryId = props.categoryId;
    this.isActive = props.isActive;
    this.createdAt = props.createdAt;
    this.updatedAt = props.updatedAt;
  }
}
