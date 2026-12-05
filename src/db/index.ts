import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as authSchema from "./auth-schema";
import * as schema from "./schema";

const url = process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL is not set");

// prepare: false is required by Supabase's transaction pooler.
// max is small on purpose for serverless; tune if requests queue.
const client = postgres(url, { prepare: false, max: 3 });

export const db = drizzle(client, {
  schema: { ...authSchema, ...schema },
  casing: "snake_case",
});
