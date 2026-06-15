# AI 执行工作流 (SOP)

当你收到开发任务时，请严格按照以下步骤执行：

1.  **勘察 (Read)**: 必须先阅读相关的现有文件，理解当前的代码结构。不要凭空创建文件。
2.  **规划 (Plan)**: 列出需要新增或修改的文件清单（Checklist）。不要立刻写代码。
3.  **契约先行 (Contract First)**:
    - 如果是 API 变更，先定义 Zod Schema 和 TypeScript 类型。
    - 如果是 DB 变更，先写 Prisma Schema 迁移。
4.  **核心逻辑 (Core)**: 编写 Service 层的业务逻辑。
5.  **单元测试 (Test)**: 编写并运行 Service 的单元测试，确保逻辑正确。
6.  **接口实现 (Interface)**: 编写 Controller 和路由绑定。
7.  **集成测试 (Integration)**: 编写 API 测试，模拟真实请求。
8.  **收尾检查 (Verify)**:
    - 运行 `pnpm lint --fix` 修复格式问题。
    - 运行 `pnpm build` 确保 TypeScript 编译通过。
    - 运行 `pnpm test` 确保所有测试变绿。
9.  **提交 (Commit)**: 如果以上全部通过，生成 Commit Message (使用 Conventional Commits 规范)。

## 注意事项
- 如果某一步报错超过 3 次无法解决，立即停止并报错，不要死循环。
- 不要修改与当前任务无关的代码。