import dotenv from 'dotenv';

dotenv.config({ quiet: true });

function getEnv(name: string, defaultValue?: string): string {
  const value = process.env[name] ?? defaultValue;

  if (value === undefined || value === '') {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

function getNumberEnv(name: string, defaultValue: number): number {
  const value = process.env[name];

  if (value === undefined || value === '') {
    return defaultValue;
  }

  const parsed = Number(value);

  if (Number.isNaN(parsed)) {
    throw new Error(`Environment variable ${name} must be a number`);
  }

  return parsed;
}

function getOptionalEnv(name: string, defaultValue = ''): string {
  return process.env[name] ?? defaultValue;
}

function getBooleanEnv(name: string, defaultValue: boolean): boolean {
  const value = process.env[name];

  if (value === undefined || value === '') {
    return defaultValue;
  }

  return ['1', 'true', 'yes', 'on'].includes(value.toLowerCase());
}

export const env = {
  nodeEnv: getEnv('NODE_ENV', 'development'),
  appHost: getEnv('APP_HOST', '127.0.0.1'),
  appPort: getNumberEnv('APP_PORT', 3000),
  appProxy: getBooleanEnv('APP_PROXY', false),
  appJsonLimit: getEnv('APP_JSON_LIMIT', '1mb'),
  corsOrigin: getEnv('CORS_ORIGIN', '*'),

  mysqlHost: getEnv('MYSQL_HOST', '127.0.0.1'),
  mysqlPort: getNumberEnv('MYSQL_PORT', 3306),
  mysqlUser: getEnv('MYSQL_USER', 'root'),
  mysqlPassword: getOptionalEnv('MYSQL_PASSWORD'),
  mysqlDatabase: getEnv('MYSQL_DATABASE', 'demo'),
  mysqlConnectionLimit: getNumberEnv('MYSQL_CONNECTION_LIMIT', 10),

  redisUrl: getEnv('REDIS_URL', 'redis://127.0.0.1:6379'),
  redisDatabase: getNumberEnv('REDIS_DB', 0),
};
