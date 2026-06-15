import type { Context } from 'koa';

import { userService } from '../services/user.service';
import { success } from '../utils/response';

export const userController = {
  async list(ctx: Context): Promise<void> {
    const users = await userService.listUsers({
      ...ctx.query,
      ...(ctx.request.body as Record<string, unknown>),
    });
    success(ctx, users);
  },

  async detail(ctx: Context): Promise<void> {
    const id = Number(ctx.params.id);
    const user = await userService.getUserById(id);
    success(ctx, user);
  },

  async create(ctx: Context): Promise<void> {
    const user = await userService.createUser(ctx.request.body);
    success(ctx, user, 'created', 201);
  },
};
