import type { Context, Next } from 'koa';

import { logger } from '../utils/logger';
import { uuidv4 } from '../utils/request';

export async function requestLoggerMiddleware(
  ctx: Context,
  next: Next,
): Promise<void> {
  const startedAt = Date.now();
  const requestId = uuidv4();

  ctx.state.requestId = requestId;
  ctx.set('X-Request-Id', requestId);

  await next();

  logger.info(`${ctx.method} ${ctx.path} ${ctx.status}`, {
    requestId,
    durationMs: Date.now() - startedAt,
    ip: ctx.ip,
  });
}
