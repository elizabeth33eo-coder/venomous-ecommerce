"use server";

import { apiFetch } from "@/lib/api";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function deleteProductAction(formData: FormData) {
  const id = formData.get("id");

  if (!id || typeof id !== "string") {
    throw new Error("ID de producto inválido");
  }

  await apiFetch(`/api/products/${id}`, {
    method: "DELETE",
  });

  revalidatePath("/admin/products");
  redirect("/admin/products");
}
