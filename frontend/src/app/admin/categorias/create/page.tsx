import CategoryForm from "../components/CategoryForm";

export default function CreateCategoryPage() {
  return (
    <main className="p-6">
      <h1 className="text-3xl mb-6">Crear categoría</h1>
      <CategoryForm mode="create" />
    </main>
  );
}