import { apiFetch } from "@/lib/api";
import { Category } from "@/lib/types";
import CategoryForm from "../components/CategoryForm";

export default async function EditCategoryPage({ params }: { params: { id: string } }) {
  const category = await apiFetch<Category>(`/categories/${params.id}`);

  return (
    <main className="p-6">
      <h1 className="text-3xl mb-6">Editar categoría</h1>
      <CategoryForm mode="edit" category={category} />
    </main>
  );
}