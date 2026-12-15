"use server";

import { apiFetch } from "@/lib/api";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createCategoryAction(formData: FormData) {
  const name = formData.get("name");

  if (!name || typeof name !== "string" || !name.trim()) {
    throw new Error("El nombre de la categoría es obligatorio");
  }

  await apiFetch("/api/categories", {
    method: "POST",
    body: JSON.stringify({
      name: name.trim(),
    }),
  });

  revalidatePath("/admin/categories");
  redirect("/admin/categories");
}
