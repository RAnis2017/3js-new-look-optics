import { categories, products } from "./seed.js";

const snapshot = {
  categories,
  products,
  generatedAt: new Date().toISOString(),
};

console.log(JSON.stringify(snapshot, null, 2));
