import { PrismaClient } from '@prisma/client';

import { logger } from '../utils/logger';

export const prisma = new PrismaClient({
  log: ['error', 'warn'],
});

export async function pingPrisma(): Promise<void> {
  await prisma.$queryRaw`SELECT 1`;
}

export async function closePrismaClient(): Promise<void> {
  await prisma.$disconnect();
  logger.info('Prisma client closed');
}
