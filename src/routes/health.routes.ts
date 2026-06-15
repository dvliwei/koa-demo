import Router from '@koa/router';

import { healthController } from '../controllers/health.controller';

export const healthRouter = new Router();

healthRouter.get('/', healthController.check);
