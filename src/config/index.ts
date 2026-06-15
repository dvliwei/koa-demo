import { env } from './env';

export const config = {
  env: env.nodeEnv,
  isProduction: env.nodeEnv === 'production',
  app: {
    host: env.appHost,
    port: env.appPort,
    proxy: env.appProxy,
    jsonLimit: env.appJsonLimit,
  },
  cors: {
    origin: env.corsOrigin,
  },
  mysql: {
    host: env.mysqlHost,
    port: env.mysqlPort,
    user: env.mysqlUser,
    password: env.mysqlPassword,
    database: env.mysqlDatabase,
    connectionLimit: env.mysqlConnectionLimit,
  },
  redis: {
    url: env.redisUrl,
    database: env.redisDatabase,
  },
} as const;
