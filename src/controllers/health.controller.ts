import type { Context } from 'koa';

import { healthService } from '../services/health.service';
import { success } from '../utils/response';

export const healthController = {
  async check(ctx: Context): Promise<void> {
    const result = await healthService.check();
    success(ctx, result);
  },
};
