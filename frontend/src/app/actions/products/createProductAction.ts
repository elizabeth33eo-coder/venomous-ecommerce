"use server";

import { apiFetch } from "@/lib/api";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createProductAction(formData: FormData) {
  const name = formData.get("name");
  const description = formData.get("description");
  const price = Number(formData.get("price"));
  const stock = Number(formData.get("stock"));
  const categoryId = formData.get("categoryId");
  const imageUrl = formData.get("image"); // Por si tenés un input con name="image"

  await apiFetch("/api/products", {
    method: "POST",
    body: JSON.stringify({
      name,
      description,
      priceInCents: Math.round(price * 100),
      stock: Math.floor(stock),
      categoryId,
      images: typeof imageUrl === "string" && imageUrl.trim() ? [imageUrl.trim()] : [],
    }),
  });

  revalidatePath("/admin/products");
  redirect("/admin/products");
}
