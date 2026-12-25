import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import { z } from 'zod';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const REPO_ROOT = path.resolve(__dirname, '../../../..');

const rootEnvPath = path.join(REPO_ROOT, '.env');
if (fs.existsSync(rootEnvPath)) {
  dotenv.config({ path: rootEnvPath });
}

const EnvSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().min(1).max(65535).default(3000),
  DATABASE_PATH: z.string().trim().min(1).default('./database/theproviders.db'),
  CORS_ORIGIN: z.string().trim().default('http://localhost:5173'),
  STORE_NAME: z.string().trim().min(1).default('The Providers'),
  STORE_WHATSAPP: z
    .string()
    .trim()
    .regex(/^[1-9]\d{7,14}$/)
    .default('923324142051'),
  STORE_PHONE: z.string().trim().min(7).default('0300-4286327'),
  STORE_EMAIL: z.string().email().default('theproviderbooks@gmail.com'),
  STORE_CITY: z.string().trim().min(1).default('Lahore'),
});

export type AppEnv = z.infer<typeof EnvSchema>;

export function loadEnv(): AppEnv {
  const parsed = EnvSchema.safeParse(process.env);
  if (!parsed.success) {
    console.error('Invalid environment configuration:', parsed.error.flatten().fieldErrors);
    throw new Error('Invalid environment configuration');
  }
  return parsed.data;
}

export function resolveRepoPath(targetPath: string): string {
  return path.isAbsolute(targetPath) ? targetPath : path.resolve(REPO_ROOT, targetPath);
}

export const env = loadEnv();
