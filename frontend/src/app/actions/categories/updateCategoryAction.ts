"use server";

import { apiFetch } from "@/lib/api";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function updateCategoryAction(formData: FormData) {
  const id = formData.get("id");
  const name = formData.get("name");

  if (!id || typeof id !== "string") {
    throw new Error("ID de categoría inválido");
  }

  if (!name || typeof name !== "string" || !name.trim()) {
    throw new Error("El nombre de la categoría es obligatorio");
  }

  await apiFetch(`/api/categories/${id}`, {
    method: "PUT",
    body: JSON.stringify({
      name: name.trim(),
    }),
  });

  revalidatePath("/admin/categories");
  redirect("/admin/categories");
}
