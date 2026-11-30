import "server-only";
import { mkdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

const globalForDb = globalThis as unknown as { pearlDb?: DatabaseSync };

function databasePath() {
  if (process.env.DATABASE_PATH) return process.env.DATABASE_PATH;
  // Vercel only allows writes to /tmp, and wipes it. Good enough for a demo, never for real sign-ups.
  if (process.env.VERCEL) return "/tmp/pearl.db";
  return path.join(/* turbopackIgnore: true */ process.cwd(), "data", "pearl.db");
}

/** Opens the database on first use, so building the site never touches it. */
export function db() {
  if (!globalForDb.pearlDb) {
    const file = databasePath();
    mkdirSync(path.dirname(file), { recursive: true });
    const connection = new DatabaseSync(file);
    connection.exec("PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON; PRAGMA busy_timeout = 5000;");
    connection.exec(readFileSync(path.join(process.cwd(), "db", "schema.sql"), "utf8"));
    globalForDb.pearlDb = connection;
  }
  return globalForDb.pearlDb;
}

/** Runs the work as one unit: all of it is saved, or none of it. */
export function transaction<T>(work: () => T): T {
  const connection = db();
  connection.exec("BEGIN IMMEDIATE");
  try {
    const result = work();
    connection.exec("COMMIT");
    return result;
  } catch (error) {
    connection.exec("ROLLBACK");
    throw error;
  }
}
