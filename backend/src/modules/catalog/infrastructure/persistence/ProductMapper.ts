import { Types } from "mongoose";
import { Money } from "../../../../shared/domain/Money";
import { Product } from "../../domain/Product";
import { ProductData } from "../../domain/ProductRepository";

export interface ProductDocument {
  _id: Types.ObjectId;
  name: string;
  slug: string;
  description: string;
  priceInCents: number;
  stock: number;
  images: string[];
  categoryId: Types.ObjectId;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export class ProductMapper {
  static toDomain(doc: ProductDocument): Product {
    return new Product({
      id: doc._id.toString(),
      name: doc.name,
      slug: doc.slug,
      description: doc.description,
      price: Money.fromCents(doc.priceInCents),
      stock: doc.stock,
      images: doc.images,
      categoryId: doc.categoryId.toString(),
      isActive: doc.isActive,
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
    });
  }

  // de dominio a lo que se guarda en Mongo
  static toPersistence(data: ProductData) {
    return {
      name: data.name,
      slug: data.slug,
      description: data.description,
      priceInCents: data.price.inCents,
      stock: data.stock,
      images: data.images,
      categoryId: data.categoryId,
      isActive: data.isActive,
    };
  }
}
