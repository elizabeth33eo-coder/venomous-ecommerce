import { model, Schema } from "mongoose";

const isInteger = {
  validator: Number.isInteger,
  message: "Debe ser un número entero",
};

const productSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String, required: true, trim: true },
    priceInCents: { type: Number, required: true, min: 1, validate: isInteger },
    stock: { type: Number, required: true, min: 0, validate: isInteger },
    images: { type: [String], default: [] },
    categoryId: {
      type: Schema.Types.ObjectId,
      ref: "Category",
      required: true,
      index: true,
    },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true },
);

// índice de texto para la búsqueda `q`
productSchema.index(
  { name: "text", description: "text" },
  { default_language: "spanish" },
);

export const ProductModel = model("Product", productSchema);
