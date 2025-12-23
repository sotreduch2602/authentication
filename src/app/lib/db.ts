import { drizzle } from "drizzle-orm/postgres-js";
import * as schema from "./schema";
import postgres from "postgres";

if (!process.env.POSTGRES_URL) {
  throw new Error(
    "SUPABASE_DATABASE_URL is not set. Please create a .env.local file with your Supabase database connection string.\n" +
      "Get it from: Supabase Dashboard > Settings > Database > Connection string > Connection pooling\n" +
      "See .env.example for the format."
  );
}

const connectionString = process.env.POSTGRES_URL;
const client = postgres(connectionString);
export const db = drizzle(client, { schema });
