import { model, Schema } from "mongoose";
import { ROLES } from "../../domain/Role";
import { lowercase } from "zod";

const userSchema = new Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    passwordHash: { type: String, required: true },
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    role: {
      type: String,
      enum: [...ROLES],
      required: true,
      default: "customer",
    },
  },
  { timestamps: true }, // crea createdAt y updatedAt solos
);

export const UserModel = model("User", userSchema);
