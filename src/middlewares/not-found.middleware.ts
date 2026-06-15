import type { Context } from 'koa';

import { fail } from '../utils/response';

export async function notFoundMiddleware(ctx: Context): Promise<void> {
  fail(ctx, `Route ${ctx.method} ${ctx.path} not found`, 404, 'NOT_FOUND');
}
