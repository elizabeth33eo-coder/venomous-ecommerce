import { Types } from "mongoose";
import { ConflictError } from "../../../../shared/domain/errors/DomainError";
import { Email } from "../../domain/Email";
import { User } from "../../domain/User";
import { NewUser, UserRepository } from "../../domain/UserRepository";
import { UserDocument, UserMapper } from "./UserMapper";
import { UserModel } from "./UserModel";

function isDuplicateKeyError(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    (error as { code?: unknown }).code === 11000
  );
}

export class MongoUserRepository implements UserRepository {
  async findByEmail(email: Email): Promise<User | null> {
    const doc = await UserModel.findOne({
      email: email.value,
    }).lean<UserDocument>();
    return doc ? UserMapper.toDomain(doc) : null;
  }

  async findById(id: string): Promise<User | null> {
    if (!Types.ObjectId.isValid(id)) return null;
    const doc = await UserModel.findById(id).lean<UserDocument>();
    return doc ? UserMapper.toDomain(doc) : null;
  }

  async create(data: NewUser): Promise<User> {
    try {
      const doc = await UserModel.create({
        email: data.email.value,
        passwordHash: data.passwordHash,
        firstName: data.firstName,
        lastName: data.lastName,
        role: data.role,
      });
      return UserMapper.toDomain(doc.toObject<UserDocument>());
    } catch (error) {
      // dos registros simultáneos con el mismo email: lo frena el índice único
      if (isDuplicateKeyError(error))
        throw new ConflictError("El email ya está registrado");
      throw error;
    }
  }
}
