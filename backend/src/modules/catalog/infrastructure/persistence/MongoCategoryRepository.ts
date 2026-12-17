import { Types } from "mongoose";
import { ConflictError } from "../../../../shared/domain/errors/DomainError";
import { isDuplicateKeyError } from "../../../../shared/infrastructure/mongo/duplicateKey";
import { Category } from "../../domain/Category";
import { CategoryRepository } from "../../domain/CategoryRepository";
import { CategoryDocument, CategoryMapper } from "./CategoryMapper";
import { CategoryModel } from "./CategoryModel";

export class MongoCategoryRepository implements CategoryRepository {
  async findAll(): Promise<Category[]> {
    const docs = await CategoryModel.find()
      .sort({ name: 1 })
      .lean<CategoryDocument[]>();
    return docs.map((doc) => CategoryMapper.toDomain(doc));
  }

  async findById(id: string): Promise<Category | null> {
    if (!Types.ObjectId.isValid(id)) return null;
    const doc = await CategoryModel.findById(id).lean<CategoryDocument>();
    return doc ? CategoryMapper.toDomain(doc) : null;
  }

  async existsBySlug(slug: string): Promise<boolean> {
    return (await CategoryModel.exists({ slug })) !== null;
  }

  async findBySlug(slug: string): Promise<Category | null> {
    const doc = await CategoryModel.findOne({ slug }).lean<CategoryDocument>();
    return doc ? CategoryMapper.toDomain(doc) : null;
  }

  async update(
    id: string,
    data: { name: string; slug: string },
  ): Promise<Category | null> {
    if (!Types.ObjectId.isValid(id)) return null;
    try {
      const doc = await CategoryModel.findByIdAndUpdate(id, data, {
        new: true,
        runValidators: true,
      }).lean<CategoryDocument>();
      return doc ? CategoryMapper.toDomain(doc) : null;
    } catch (error) {
      if (isDuplicateKeyError(error))
        throw new ConflictError("La categoría ya existe");
      throw error;
    }
  }

  async delete(id: string): Promise<boolean> {
    if (!Types.ObjectId.isValid(id)) return false;
    const result = await CategoryModel.deleteOne({ _id: id });
    return result.deletedCount > 0;
  }

  async create(data: { name: string; slug: string }): Promise<Category> {
    try {
      const doc = await CategoryModel.create(data);
      return CategoryMapper.toDomain(doc.toObject<CategoryDocument>());
    } catch (error) {
      if (isDuplicateKeyError(error))
        throw new ConflictError("La categoría ya existe");
      throw error;
    }
  }
}
