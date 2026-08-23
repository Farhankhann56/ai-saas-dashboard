import { createApp } from './app.js';
import { connectDatabase } from './config/database.js';
import { env } from './config/env.js';
import { aiProvidersConfig } from './config/aiProviders.js';

function start() {
  const app = createApp();

  const server = app.listen(env.port, () => {
    console.log(`[server] AI SaaS Dashboard API listening on http://localhost:${env.port}`);
    console.log(`[server] Environment: ${env.nodeEnv}`);
    console.log(`[server] Active AI provider: ${aiProvidersConfig.default}`);
    const activeProviderConfig = aiProvidersConfig.providers[aiProvidersConfig.default];
    console.log(`[server] Active AI model: ${activeProviderConfig?.model}`);
    console.log(`[server] Active AI key present: ${Boolean(activeProviderConfig?.apiKey)}`);
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.error(
        `\n[server] Port ${env.port} is already in use.\n` +
        `  Either another process is using it, or a previous server instance` +
        ` is still running.\n\n` +
        `  Fix: open backend/.env and change PORT to something else (e.g. PORT=5050),\n` +
        `  then update frontend/.env's VITE_API_BASE_URL to match, and restart both.\n`
      );
      process.exit(1);
    }
    throw err;
  });

  // Connects in the background — logs success/failure but never blocks the
  // HTTP server from accepting requests (see serverSelectionTimeoutMS above).
  connectDatabase();
}

start();
