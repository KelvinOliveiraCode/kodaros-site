import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import pg from "pg";

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL is not set.");
  process.exit(1);
}

const here = path.dirname(fileURLToPath(import.meta.url));
const sql = await readFile(path.join(here, "..", "db", "schema.sql"), "utf8");

const pool = new pg.Pool({ connectionString: url, max: 1 });
try {
  await pool.query(sql);
  console.log("Schema applied.");
} finally {
  await pool.end();
}
