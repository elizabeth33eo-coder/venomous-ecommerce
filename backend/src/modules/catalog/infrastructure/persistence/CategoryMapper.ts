import { Types } from "mongoose";
import { Category } from "../../../catalog/domain/Category";

export interface CategoryDocument {
  _id: Types.ObjectId;
  name: string;
  slug: string;
}

export class CategoryMapper {
  static toDomain(doc: CategoryDocument): Category {
    return new Category(doc._id.toString(), doc.name, doc.slug);
  }
}
