# 代码风格指南

## TypeScript 规范
- 严格模式 (Strict Mode) 必须遵守。
- 类型定义：对象形状用 `interface`，联合类型用 `type`。
- 异步处理：必须使用 `async/await`，严禁使用回调地狱。

## 命名规范
- 文件名：kebab-case (短横线连接，如 `user-service.ts`)
- 类名：PascalCase (如 `UserService`)
- 变量/函数：camelCase (如 `getUserById`)
- 常量：UPPER_SNAKE_CASE (如 `MAX_RETRY_COUNT`)
- 注释: 必须使用 `//` 开头，且内容必须是中文。

## 导入 (Import) 顺序
1. Node.js 内置模块 (如 `path`, `fs`)
2. 第三方库 (如 `fastify`, `zod`)
3. 内部模块 (使用 `@/` 别名，如 `@/services/user.service`)
4. 类型导入 (必须使用 `import type`)

## 日志规范
- 生产环境严禁使用 `console.log`，必须使用 `pino` 日志实例。