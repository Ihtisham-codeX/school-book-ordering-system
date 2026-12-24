import { createApp } from './app.js';
import { env } from './config/env.js';
import { closeDb, getDb } from './database/connection.js';

// Verify SQLite connection eagerly on startup
getDb();

const app = createApp();
const server = app.listen(env.PORT, () => {
  console.info(`[api] The Providers API listening on http://localhost:${env.PORT}`);
});

function shutdown() {
  server.close(() => {
    closeDb();
    process.exit(0);
  });
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
