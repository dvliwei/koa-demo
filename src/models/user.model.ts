import type { Prisma } from '@prisma/client';

import { prisma } from '../db/prisma';

const userSelect = {
  id: true,
  name: true,
  email: true,
  createdAt: true,
  updatedAt: true,
} satisfies Prisma.UserSelect;

type UserRecord = Prisma.UserGetPayload<{ select: typeof userSelect }>;

export interface User {
  id: number;
  name: string;
  email: string;
  createdAt: Date | null;
  updatedAt: Date | null;
}

export interface SearchUserInput {
  name?: string;
  email?: string;
}

export interface ListUsersInput {
  page: number;
  pageSize: number;
  search: SearchUserInput;
}
export interface CreateUserInput {
  name: string;
  email: string;
  password: string;
}

function toUser(row: UserRecord): User {
  return {
    id: Number(row.id),
    name: row.name,
    email: row.email,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  };
}

export const userModel = {
  async findMany(): Promise<User[]> {
    const rows = await prisma.user.findMany({
      select: userSelect,
      orderBy: {
        id: 'desc',
      },
      take: 100,
    });

    return rows.map(toUser);
  },

  async findById(id: number): Promise<User | null> {
    const user = await prisma.user.findUnique({
      select: userSelect,
      where: {
        id: BigInt(id),
      },
    });

    return user ? toUser(user) : null;
  },

// 创建用户
  async create(input: CreateUserInput): Promise<number> {
    const user = await prisma.$transaction(async (tx) => {
      return tx.user.create({
        data: {
          name: input.name,
          email: input.email,
          password: input.password,
        },
        select: {
          id: true,
        },
      });
    });
    return Number(user.id);
  },
  async listUsersWithPage(input: ListUsersInput): Promise<User[]> {
    const { page, pageSize, search } = input;
    const rows = await prisma.user.findMany({
      select: userSelect,
      where: {
        ...(search.name ? { name: { contains: search.name } } : {}),
        ...(search.email ? { email: { contains: search.email } } : {}),
      },
      orderBy: {
        id: 'desc',
      },
      skip: (page - 1) * pageSize,
      take: pageSize,
    });

    return rows.map(toUser);
  },
};
