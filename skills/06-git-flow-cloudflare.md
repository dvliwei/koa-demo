---
name: git-flow-cloudflare
description: 标准 Git Flow 工作流规范（适配 Cloudflare Pages）。用于指导日常开发、版本发布及线上紧急修复。当用户提及“发布”、“提测”、“修Bug”、“Hotfix”或“打Tag”时触发此 Skill。
---

# Git Flow 标准化作业流程 (Cloudflare)

本项目采用改良版 Git Flow，配合 Cloudflare 自动部署。请严格按照以下规范执行 Git 操作。

## 1. 分支拓扑结构

- **main**: 线上生产分支。受保护，仅接收 `develop` 或 `hotfix` 的 PR。
- **develop**: 测试环境分支。推送到此分支会自动触发 Cloudflare 部署。
- **feature/***: 功能开发分支。从 `develop` 检出。
- **hotfix/***: 紧急修复分支。从 `main` 检出。

## 2. 日常功能开发流程

当用户需要开发新功能时，请执行以下步骤：

1.  **切源**：确保本地 `develop` 分支是最新的。
2.  **创建分支**：从 `develop` 创建功能分支（命名规范：`feature/模块名-简述`）。
3.  **开发与提交**：进行代码开发，完成后提交至远程。
4.  **提测**：发起 Pull Request (PR)，目标分支选择 `develop`。

## 3. 版本发布流程
当用户准备上线时，请执行以下步骤：
1.  **发起发布 PR**：在 GitHub/GitLab 上发起 PR，来源 `develop`，目标 `main`。
2.  **代码评审与合并**：等待 Code Review 通过后合并。
3.  **打 Tag (版本号语义化)**：
4.  **构建发布**：从 `main` 分支或刚创建的 `tag` 打包静态文件进行生产发布。

## 4. 线上紧急修复 (Hotfix) 流程
当出现线上 Bug 需要立即修复时，**必须严格遵循此流程**，切勿直接修改 `develop` 后上线。
1.  **创建 Hotfix 分支**：
*   切回 `main` 分支，拉取最新代码。
*   创建 `hotfix` 分支（命名规范：`hotfix/问题描述-修复`）。
2.  **修复与合并主分支**：
*   修复代码并测试。
*   发起 PR 到 `main`。
*   合并后立即打 **Patch 版本号**（例如 `v1.2.1`）。
3.  **发布线上**：从 `main/tag` 打包并发布生产环境。
4.  **同步回开发环境（关键步骤）**：
*   **禁止**直接从 `main` 合并到 `develop`（会导致历史混乱）。
*   **必须**再次发起一个 PR，将刚才的 `hotfix/xxx` 分支合并到 `develop`。
*   这样做确保了下次 `develop` 发布时会自然包含此修复。

### ⚠️ Hotfix 红线
> **绝对禁止**：`git merge main develop`
> **正确做法**：`hotfix -> main` + `hotfix -> develop`