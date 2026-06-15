import type Koa from 'koa';
import Router from '@koa/router';

import { healthRouter } from './health.routes';
import { userRouter } from './user.routes';

const apiRouter = new Router({ prefix: '/api' });

apiRouter.use('/health', healthRouter.routes(), healthRouter.allowedMethods());
apiRouter.use('/users', userRouter.routes(), userRouter.allowedMethods());

export function registerRoutes(app: Koa): void {
  app.use(apiRouter.routes());
  app.use(apiRouter.allowedMethods());
}
