"use server";

import { apiFetch } from "@/lib/api";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function updateProductAction(formData: FormData) {
  const id = formData.get("id");
  const name = formData.get("name");
  const description = formData.get("description");
  const price = Number(formData.get("price"));
  const stock = Number(formData.get("stock"));
  const categoryId = formData.get("categoryId");
  const imageUrl = formData.get("image");
  const isActive = formData.get("isActive") === "on";

  if (!id || typeof id !== "string") {
    throw new Error("ID de producto inválido");
  }

  await apiFetch(`/api/products/${id}`, {
    method: "PUT",
    body: JSON.stringify({
      name,
      description,
      priceInCents: Math.round(price * 100),
      stock: Math.floor(stock),
      categoryId,
      images:
        typeof imageUrl === "string" && imageUrl.trim()
          ? [imageUrl.trim()]
          : [],
      isActive,
    }),
  });

  revalidatePath("/admin/products");
  redirect("/admin/products");
}
