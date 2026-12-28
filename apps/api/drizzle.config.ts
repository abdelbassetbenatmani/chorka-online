import { defineConfig } from "drizzle-kit";

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/modules/**/*.schema.ts",
  out: "./drizzle",
  // Migrations need Neon's direct URL, not the pooled one. Drizzle Kit reads .env itself.
  dbCredentials: { url: process.env.DATABASE_URL_UNPOOLED! },
});
