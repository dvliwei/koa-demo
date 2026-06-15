import type { Context, Next } from 'koa';

import { config } from '../config';
import { AppError } from '../utils/app-error';
import { logger } from '../utils/logger';
import { fail } from '../utils/response';

export async function errorMiddleware(ctx: Context, next: Next): Promise<void> {
  try {
    await next();
  } catch (error) {
    if (error instanceof AppError) {
      fail(ctx, error.message, error.status, error.code);
      return;
    }

    logger.error('Unhandled request error', error as Error);

    fail(
      ctx,
      config.isProduction ? 'Internal server error' : (error as Error).message,
      500,
      'INTERNAL_ERROR',
    );
  }
}
