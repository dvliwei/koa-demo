import { pingPrisma } from '../db/prisma';
import { pingRedis } from '../db/redis';

type DependencyStatus = 'ok' | 'error';

export interface HealthCheckResult {
  status: 'ok';
  uptime: number;
  timestamp: string;
  dependencies: {
    mysql: DependencyStatus;
    redis: DependencyStatus;
  };
}

async function checkDependency(task: () => Promise<void>): Promise<DependencyStatus> {
  try {
    await task();
    return 'ok';
  } catch {
    return 'error';
  }
}

export const healthService = {
  async check(): Promise<HealthCheckResult> {
    const [mysql, redis] = await Promise.all([
      checkDependency(pingPrisma),
      checkDependency(pingRedis),
    ]);

    return {
      status: 'ok',
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
      dependencies: {
        mysql,
        redis,
      },
    };
  },
};
