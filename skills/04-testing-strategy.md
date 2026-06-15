# 架构分层规则

## 依赖流向 (Dependency Rule)
必须是单向的，绝不能反向：
Interfaces (路由) -> Services (业务) -> Repositories (数据) -> Database

## 各层职责
1. **Interfaces (Controller)**:
    - 只负责接收 Request，返回 Response。
    - 不允许包含业务逻辑。
    - 必须使用 Zod 校验入参。
2. **Services**:
    - 核心业务逻辑所在地。
    - 不知道 HTTP 的存在，不能依赖 Request/Response 对象。
3. **Repositories**:
    - 只允许写数据库查询语句 (Prisma Client)。
    - Service 不能直接调用 Prisma，必须通过 Repository。

## 错误处理
- 业务错误抛出自定义的 `AppError` (定义在 `shared/errors`)。
- 不要在底层吞掉错误 (try/catch 后不抛出)。
- 系统级错误由全局错误处理器统一捕获。