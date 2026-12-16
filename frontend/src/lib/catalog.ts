export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
}

interface ApiProduct {
  id: string;
  name: string;
  description: string;
  priceInCents: number;
  images: string[];
}

const apiUrl = process.env.API_URL ?? "http://localhost:3000/api";

function mapProduct(product: ApiProduct): Product {
  return {
    id: product.id,
    name: product.name,
    description: product.description,
    price: product.priceInCents / 100,
    image: product.images[0] || "/images/product-placeholder.svg",
  };
}

export async function listProducts(): Promise<Product[]> {
  const products: Product[] = [];
  let page = 1;
  let totalPages = 1;
  do {
    const response = await fetch(`${apiUrl}/products?page=${page}&limit=50`, {
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) throw new Error("No se pudieron cargar los productos.");
    const result: { data: ApiProduct[]; totalPages: number } =
      await response.json();
    products.push(...result.data.map(mapProduct));
    totalPages = result.totalPages;
    page++;
  } while (page <= totalPages);
  return products;
}

export async function listFilteredProducts(
  categoryId?: string,
  q?: string
): Promise<Product[]> {
  const products: Product[] = [];
  let page = 1;
  let totalPages = 1;

  do {
    const params = new URLSearchParams({
      page: String(page),
      limit: "50",
    });
    if (categoryId) params.set("categoryId", categoryId);
    if (q) params.set("q", q);

    const response = await fetch(`${apiUrl}/products?${params.toString()}`, {
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) throw new Error("No se pudieron cargar los productos.");

    const result: { data: ApiProduct[]; totalPages: number } =
      await response.json();
    products.push(...result.data.map(mapProduct));
    totalPages = result.totalPages;
    page++;
  } while (page <= totalPages);

  return products;
}

export async function getProduct(id: string): Promise<Product | null> {
  if (!/^[a-f\d]{24}$/i.test(id)) return null;
  const response = await fetch(`${apiUrl}/products/${encodeURIComponent(id)}`, {
    cache: "no-store",
    signal: AbortSignal.timeout(10000),
  });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error("No se pudo cargar el producto.");
  return mapProduct(await response.json());
}
