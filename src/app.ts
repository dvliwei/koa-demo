import Koa from 'koa';
import bodyParser from 'koa-bodyparser';
import cors from '@koa/cors';
import helmet from 'koa-helmet';

import { config } from './config';
import { errorMiddleware } from './middlewares/error.middleware';
import { notFoundMiddleware } from './middlewares/not-found.middleware';
import { requestLoggerMiddleware } from './middlewares/request-logger.middleware';
import { registerRoutes } from './routes';

export function createApp(): Koa {
  const app = new Koa();

  app.proxy = config.app.proxy;

  app.use(errorMiddleware);
  app.use(requestLoggerMiddleware);
  app.use(helmet());
  app.use(cors({ origin: config.cors.origin }));
  app.use(bodyParser({ jsonLimit: config.app.jsonLimit }));

  registerRoutes(app);

  app.use(notFoundMiddleware);

  return app;
}
