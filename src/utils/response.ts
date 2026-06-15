import type { Context } from 'koa';

export interface ApiResponse<T> {
  success: boolean;
  code: string;
  message: string;
  data: T | null;
  request_id: string;
}

export function success<T>(
  ctx: Context,
  data: T,
  message = 'ok',
  status = 200,
): void {
  ctx.status = status;
  ctx.body = {
    success: true,
    code: 'OK',
    message,
    data,
    request_id: ctx.state.requestId,
  } satisfies ApiResponse<T>;
}

export function fail(
  ctx: Context,
  message: string,
  status = 500,
  code = 'INTERNAL_ERROR',
): void {
  ctx.status = status;
  ctx.body = {
    success: false,
    code,
    message,
    data: null,
    request_id: ctx.state.requestId,
  } satisfies ApiResponse<null>;
}
