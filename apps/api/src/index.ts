import Fastify from "fastify";
import cors from "@fastify/cors";
import { getActiveCategories, getPublishedProducts } from "./catalog/service.js";

const app = Fastify({ logger: true });

await app.register(cors, {
  origin: true,
});

app.get("/api/health", async () => {
  return { ok: true, service: "optics-api" };
});

app.get("/api/v1/categories", async () => {
  const items = getActiveCategories();

  return {
    items,
    count: items.length,
  };
});

app.get("/api/v1/products", async (request) => {
  const query = request.query as {
    category?: string;
    q?: string;
    sort?: "price_asc" | "price_desc" | "name";
  };

  const items = getPublishedProducts({
    category: query.category,
    q: query.q,
    sort: query.sort,
  });

  return {
    items,
    count: items.length,
  };
});

const port = Number(process.env.PORT ?? 4000);
const host = process.env.HOST ?? "0.0.0.0";

try {
  await app.listen({ port, host });
} catch (error) {
  app.log.error(error);
  process.exit(1);
}
