import { userModel, type CreateUserInput, type ListUsersInput, type User } from '../models/user.model';
import { AppError } from '../utils/app-error';

function assertPositiveInteger(value: number, field: string): void {
  if (!Number.isInteger(value) || value <= 0) {
    throw new AppError(`${field} must be a positive integer`, 400, 'INVALID_ARGUMENT');
  }
}

function parseCreateUserInput(payload: unknown): CreateUserInput {
  const body = payload as Partial<CreateUserInput>;

  if (!body || typeof body.name !== 'string' || body.name.trim() === '') {
    throw new AppError('name is required', 400, 'INVALID_ARGUMENT');
  }

  if (typeof body.email !== 'string' || body.email.trim() === '') {
    throw new AppError('email is required', 400, 'INVALID_ARGUMENT');
  }

  if (typeof body.password !== 'string' || body.password.trim() === '') {
    throw new AppError('password is required', 400, 'INVALID_ARGUMENT');
  }

  return {
    name: body.name.trim(),
    email: body.email.trim(),
    password: body.password.trim(),
  };
}

function parsePositiveInteger(value: unknown, field: string, defaultValue: number): number {
  const parsed = value === undefined || value === '' ? defaultValue : Number(value);

  assertPositiveInteger(parsed, field);

  return parsed;
}

function parseListUsersInput(payload: unknown): ListUsersInput {
  const body = payload as {
    page?: unknown;
    pageSize?: unknown;
    page_size?: unknown;
    search?: unknown;
    Search?: unknown;
  };

  if (!body) {
    return {
      page: 1,
      pageSize: 20,
      search: {},
    };
  }

  const page = parsePositiveInteger(body.page, 'page', 1);
  let pageSize = parsePositiveInteger(body.pageSize ?? body.page_size, 'pageSize', 20);

  if (pageSize > 100) {
    pageSize = 20;
  }

  const search = (body.search ?? body.Search ?? {}) as {
    name?: unknown;
    email?: unknown;
  };

  const name = typeof search.name === 'string' ? search.name.trim() : undefined;
  const email = typeof search.email === 'string' ? search.email.trim() : undefined;

  if (email && !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)) {
    throw new AppError('email format is invalid', 400, 'INVALID_ARGUMENT');
  }

  return {
    page,
    pageSize,
    search: {
      ...(name ? { name } : {}),
      ...(email ? { email } : {}),
    },
  };
}

export const userService = {
  async listUsers(payload: unknown): Promise<User[]> {
    const input = parseListUsersInput(payload);
    const users = await userModel.listUsersWithPage(input);
    if(!users){
      // 没有用户 但是分页参数正确 说明没有数据 但是分页参数正确 说明没有数据
      throw new AppError('users not found', 400, 'INVALID_ARGUMENT');
    }
    return users;
  },

  async getUserById(id: number): Promise<User> {
    assertPositiveInteger(id, 'id');

    const user = await userModel.findById(id);

    if (!user) {
      throw new AppError('User not found', 404, 'USER_NOT_FOUND');
    }

    return user;
  },

  async createUser(payload: unknown): Promise<User> {
    const input = parseCreateUserInput(payload);
    const id = await userModel.create(input);

    return this.getUserById(id);
  },


};
