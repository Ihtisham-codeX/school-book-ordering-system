import fs from 'node:fs';
import path from 'node:path';
import Database from 'better-sqlite3';
import { env, resolveRepoPath } from '../config/env.js';

let dbInstance: Database.Database | null = null;

export function createDatabaseConnection(dbPath: string, readonly = false): Database.Database {
  const resolved = resolveRepoPath(dbPath);
  if (!readonly) {
    fs.mkdirSync(path.dirname(resolved), { recursive: true });
  }
  const db = new Database(resolved, { readonly, fileMustExist: readonly });
  if (!readonly) {
    db.pragma('journal_mode = WAL');
  }
  db.pragma('foreign_keys = ON');
  return db;
}

export function getDb(): Database.Database {
  if (!dbInstance) {
    const isProd = env.NODE_ENV === 'production';
    dbInstance = createDatabaseConnection(env.DATABASE_PATH, isProd);
  }
  return dbInstance;
}

export function closeDb(): void {
  if (dbInstance) {
    dbInstance.close();
    dbInstance = null;
  }
}
