import { config } from './config';
import { createApp } from './app';
import { closePrismaClient } from './db/prisma';
import { closeRedisClient } from './db/redis';
import { logger } from './utils/logger';

const app = createApp();

const server = app.listen(config.app.port, config.app.host, () => {
  logger.info(`Server started at http://${config.app.host}:${config.app.port}`);
});
let isShuttingDown = false;

server.on('error', (error) => {
  logger.error('Server failed to start', error);
  process.exit(1);
});

async function shutdown(signal: NodeJS.Signals): Promise<void> {
  if (isShuttingDown) {
    return;
  }

  isShuttingDown = true;
  logger.info(`Received ${signal}, shutting down...`);

  server.close(async () => {
    await Promise.allSettled([closeRedisClient(), closePrismaClient()]);
    logger.info('Server stopped');
    process.exit(0);
  });
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
