# 项目背景与技术栈

## 基本信息
- 运行时：Node.js 20 (必须开启 ESM，禁止使用 CommonJS 的 require)
- 包管理器：pnpm (严禁使用 npm 或 yarn)
- Web 框架：Fastify (严禁使用 Express，除非旧代码兼容)
- 数据库：Mysql + Prisma ORM
- 缓存：Redis
- 校验：Zod

## 项目结构约定
src/
├── interfaces/   # 接口层：路由、控制器、Schema
├── services/     # 业务层：核心逻辑
├── repositories/ # 数据层：Prisma 封装
├── infra/        # 基础设施：DB 连接、Redis 客户端
└── shared/       # 共享代码：日志、错误类、工具函数

## 红线（绝对禁止）
1. 严禁使用 `any` 类型。实在不确定用 `unknown`。
2. 严禁直接访问 `process.env`，必须通过 `src/env.ts` 的配置模块读取。
3. 未经允许不得安装新依赖包。