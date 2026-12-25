import { createApp } from './app.js';
import { loadEnv } from './config/env.js';
import { createContainer } from './container.js';

async function main(): Promise<void> {
  const env = loadEnv();
  const container = createContainer(env);
  await container.mongo.connect();

  const app = createApp(container);
  const server = app.listen(env.port, () => {
    console.log(`[api] ${env.nodeEnv} modunda ${env.port} portunda dinliyor`);
  });

  const shutdown = (): void => {
    server.close(async () => {
      await container.mongo.close();
      process.exit(0);
    });
  };
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

main().catch((err) => {
  console.error('[api] Baslatma hatasi:', err instanceof Error ? err.message : err);
  process.exit(1);
});
