// Aula 1
/*
import "dotenv/config";

import { drizzle } from "drizzle-orm/node-postgres";
export const db = drizzle(process.env.DATABASE_URL!);
*/

// Aula 2
import "dotenv/config";

import { drizzle } from "drizzle-orm/node-postgres";

import * as schema from "./schema";
export const db = drizzle(process.env.DATABASE_URL!, {
  schema,
});
