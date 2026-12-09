import { model, Schema } from "mongoose";

const categorySchema = new Schema({
  name: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true },
});

export const CategoryModel = model("Category", categorySchema);
