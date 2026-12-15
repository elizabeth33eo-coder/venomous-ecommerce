"use server";

import { apiFetch } from "@/lib/api";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function deleteCategoryAction(formData: FormData) {
  const id = formData.get("id");

  if (!id || typeof id !== "string") {
    throw new Error("ID de categoría inválido");
  }

  await apiFetch(`/api/categories/${id}`, {
    method: "DELETE",
  });

  revalidatePath("/admin/categories");
  redirect("/admin/categories");
}
