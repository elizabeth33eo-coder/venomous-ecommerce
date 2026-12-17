import { Types } from "mongoose";
import { ConflictError } from "../../../../shared/domain/errors/DomainError";
import { isDuplicateKeyError } from "../../../../shared/infrastructure/mongo/duplicateKey";
import { Product } from "../../domain/Product";
import {
  ProductData,
  ProductRepository,
  ProductSearch,
} from "../../domain/ProductRepository";
import { ProductDocument, ProductMapper } from "./ProductMapper";
import { ProductModel } from "./ProductModel";

export class MongoProductRepository implements ProductRepository {
  async search({ q, categoryId, page, limit }: ProductSearch) {
    const filter: Record<string, unknown> = { isActive: true };
    if (q) filter.$text = { $search: q };
    if (categoryId) filter.categoryId = categoryId;

    const [docs, total] = await Promise.all([
      ProductModel.find(filter)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean<ProductDocument[]>(),
      ProductModel.countDocuments(filter),
    ]);
    return { items: docs.map((doc) => ProductMapper.toDomain(doc)), total };
  }

  async findById(id: string): Promise<Product | null> {
    if (!Types.ObjectId.isValid(id)) return null;
    const doc = await ProductModel.findById(id).lean<ProductDocument>();
    return doc ? ProductMapper.toDomain(doc) : null;
  }

  async findBySlug(slug: string): Promise<Product | null> {
    const doc = await ProductModel.findOne({ slug }).lean<ProductDocument>();
    return doc ? ProductMapper.toDomain(doc) : null;
  }

  async create(data: ProductData): Promise<Product> {
    try {
      const doc = await ProductModel.create(ProductMapper.toPersistence(data));
      return ProductMapper.toDomain(doc.toObject<ProductDocument>());
    } catch (error) {
      if (isDuplicateKeyError(error))
        throw new ConflictError("Ya existe un producto con ese nombre");
      throw error;
    }
  }

  async update(id: string, data: ProductData): Promise<Product | null> {
    if (!Types.ObjectId.isValid(id)) return null;
    try {
      const doc = await ProductModel.findByIdAndUpdate(
        id,
        ProductMapper.toPersistence(data),
        {
          new: true,
          runValidators: true,
        },
      ).lean<ProductDocument>();
      return doc ? ProductMapper.toDomain(doc) : null;
    } catch (error) {
      if (isDuplicateKeyError(error))
        throw new ConflictError("Ya existe otro producto con ese nombre");
      throw error;
    }
  }

  async deactivate(id: string): Promise<boolean> {
    if (!Types.ObjectId.isValid(id)) return false;
    const result = await ProductModel.updateOne(
      { _id: id },
      { isActive: false },
    );
    return result.matchedCount > 0;
  }
  async existsByCategoryId(categoryId: string): Promise<boolean> {
    if (!Types.ObjectId.isValid(categoryId)) return false;
    return (await ProductModel.exists({ categoryId })) !== null;
  }
}
