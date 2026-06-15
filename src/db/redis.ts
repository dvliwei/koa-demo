import { createClient } from 'redis';

import { config } from '../config';
import { logger } from '../utils/logger';

export const redisClient = createClient({
  url: config.redis.url,
});

redisClient.on('error', (error) => {
  logger.error('Redis client error', error);
});

export async function getRedisClient(): Promise<typeof redisClient> {
  if (!redisClient.isOpen) {
    await redisClient.connect();
  }

  return redisClient;
}

export async function pingRedis(): Promise<void> {
  const client = await getRedisClient();
  await client.ping();
}

export async function closeRedisClient(): Promise<void> {
  if (redisClient.isOpen) {
    await redisClient.quit();
    logger.info('Redis client closed');
  }
}
