import { readFile } from "node:fs/promises";
import { Client } from "pg";
import "dotenv/config";

if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required");
const sql = await readFile(new URL("../drizzle/product_seo.sql", import.meta.url), "utf8");
const client = new Client({
  connectionString: process.env.DATABASE_URL,
  connectionTimeoutMillis: 15000,
  statement_timeout: 20000,
});
try {
  await client.connect();
  await client.query("BEGIN");
  await client.query("SET LOCAL lock_timeout = '4s'");
  const { rows } = await client.query("SELECT to_regclass('product_seo') AS existing");
  if (!rows[0].existing) await client.query(sql);
  await client.query("SELECT product_id, settings FROM product_seo LIMIT 0");
  // This stock confirmation expires at midnight in Pakistan. Later builds skip it.
  if (Date.now() < Date.parse("2026-12-26T00:00:00+05:00")) {
    const update = await readFile(new URL("../drizzle/20261225_build_availability.sql", import.meta.url), "utf8");
    const { rowCount } = await client.query(update);
    console.log(`Saved confirmed availability for ${rowCount} unchanged PC builds.`);
  }
  // One-time selection for the reviewed Used listings. No default for new uploads.
  if (Date.now() < Date.parse("2026-12-28T00:00:00+05:00")) {
    const warranty = await readFile(new URL("../drizzle/20261227_used_warranty.sql", import.meta.url), "utf8");
    const { rowCount } = await client.query(warranty);
    console.log(`Saved the 15-day warranty for ${rowCount} unchanged Used products.`);
  }
  await client.query("COMMIT");
  console.log("GameX product SEO table verified.");
} catch (error) {
  await client.query("ROLLBACK").catch(() => {});
  console.error("Product SEO database check failed", error.code || "connection error");
  process.exitCode = 1;
} finally {
  await client.end();
}
