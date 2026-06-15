# Koa TypeScript Backend Scaffold

一个标准化的 Node.js 后台脚手架，基于 Koa + TypeScript，包含 MVC 分层、中间件、公共工具、配置管理、MySQL 连接池和 Redis 客户端。

## Scripts

```bash
npm run dev
npm run typecheck
npm run build
npm start
```

## Directory

```text
src
  app.ts                 # Koa 应用装配
  server.ts              # HTTP 服务启动和优雅退出
  config                 # 环境变量和配置聚合
  controllers            # HTTP 入参/出参
  services               # 业务逻辑
  models                 # 数据访问
  routes                 # 路由注册
  middlewares            # 全局中间件
  db                     # MySQL / Redis 连接
  utils                  # 公共工具
  types                  # 项目类型
database
  schema.sql             # 示例表结构
```

## Environment

复制 `.env.example` 为 `.env` 后按本地环境修改：

```bash
cp .env.example .env
```

## API

- `GET /api/health`：应用、MySQL、Redis 健康检查
- `GET /api/users`：用户列表
- `POST /api/users/list`：用户分页搜索
- `GET /api/users/:id`：用户详情
- `POST /api/users`：创建用户

创建用户请求示例：

```json
{
  "name": "Alice",
  "email": "alice@example.com"
}
```
