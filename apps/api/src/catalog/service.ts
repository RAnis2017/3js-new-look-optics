import { categories, products } from "./seed.js";
import { type Category, type Product } from "./types.js";

type ProductQuery = {
  category?: string;
  q?: string;
  sort?: "price_asc" | "price_desc" | "name";
};

export function getActiveCategories(): Category[] {
  return [...categories]
    .filter((category) => category.active)
    .sort((a, b) => a.displayOrder - b.displayOrder);
}

export function getPublishedProducts(query: ProductQuery = {}): Product[] {
  let filtered = [...products].filter((product) => product.published);

  if (query.category) {
    const normalizedCategory = query.category.trim().toLowerCase();
    const categoryId =
      getActiveCategories().find(
        (category) => category.slug === normalizedCategory || category.id === normalizedCategory,
      )?.id ?? normalizedCategory;

    filtered = filtered.filter(
      (product) => product.categoryId.toLowerCase() === categoryId.toLowerCase(),
    );
  }

  if (query.q) {
    const normalized = query.q.trim().toLowerCase();
    filtered = filtered.filter((product) => {
      return (
        product.name.toLowerCase().includes(normalized) ||
        product.brand.toLowerCase().includes(normalized)
      );
    });
  }

  if (query.sort === "price_asc") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (query.sort === "price_desc") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (query.sort === "name") {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  }

  return filtered;
}
