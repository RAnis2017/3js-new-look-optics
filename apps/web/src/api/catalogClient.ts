import { frameCatalog, frameCategories, type FrameProduct } from "../data/frameCatalog";

type ApiCategory = {
  id: string;
  name: string;
  slug: string;
};

type ApiProduct = {
  id: string;
  name: string;
  categoryId: string;
  price: number;
  imageThumb: string;
};

export type CatalogPayload = {
  categories: { id: string; label: string }[];
  products: FrameProduct[];
};

const API_BASE = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:4000";

export async function fetchCatalog(): Promise<CatalogPayload> {
  try {
    const [categoriesResponse, productsResponse] = await Promise.all([
      fetch(`${API_BASE}/api/v1/categories`),
      fetch(`${API_BASE}/api/v1/products`),
    ]);

    if (!categoriesResponse.ok || !productsResponse.ok) {
      throw new Error("Catalog API request failed");
    }

    const categoriesBody = (await categoriesResponse.json()) as { items: ApiCategory[] };
    const productsBody = (await productsResponse.json()) as { items: ApiProduct[] };

    const categories = categoriesBody.items.map((category) => ({
      id: category.slug,
      label: category.name,
    }));

    const categorySlugById = new Map(
      categoriesBody.items.map((category) => [category.id, category.slug]),
    );

    const products = productsBody.items.map((product) => ({
      id: product.id,
      name: product.name,
      category: categorySlugById.get(product.categoryId) ?? product.categoryId,
      price: product.price,
      image: product.imageThumb,
    }));

    return { categories, products };
  } catch {
    return { categories: frameCategories, products: frameCatalog };
  }
}
