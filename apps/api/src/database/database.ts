import { Logger } from "@nestjs/common";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { env } from "../env.js";

const pool = new Pool({ connectionString: env.databaseUrl });

// Neon closes idle connections when it sleeps. Without this, that stops the API.
pool.on("error", (error) => new Logger("Database").warn(error.message));

export const database = drizzle({ client: pool });
