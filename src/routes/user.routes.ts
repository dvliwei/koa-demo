import Router from '@koa/router';

import { userController } from '../controllers/user.controller';

export const userRouter = new Router();

userRouter.get('/', userController.list);
userRouter.post('/list', userController.list);
userRouter.get('/:id', userController.detail);
userRouter.post('/', userController.create);
