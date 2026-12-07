---
name: deterministic-quality-gates
description: 确定性质量闸门——把「我觉得代码没问题」换成「检查器退出码为 0」。按语言/框架给出该跑的 lint、类型检查、安全扫描、架构测试清单。适用于任何代码改动完成时、提交前、或需要机器可验证的质量底线时。
---

# 确定性质量闸门

## 原则
agent 的自我判断不可信，工具链的**退出码**可信。改动完成 ≠ 通过检查。把每一类风险交给一个确定性检查器："通过" = 命令 exit code 0。

## 按语言的检查矩阵（按需组合）

### Python
- 类型：`mypy` / `pyright` / `ty` / `pyrefly`（新代码严格；老代码用 `mypy-baseline` 只报新增）
- Lint/格式：`ruff check` + `ruff format --check`
- 安全：`bandit -r .`、`semgrep --config auto .`
- 测试：`pytest`（尽量带覆盖率）

### TypeScript / JavaScript
- 类型：`tsc --noEmit`（strict）
- Lint：`eslint`；针对 AI 生成代码可加 `eslint-plugin-ai-guard`（抓空 catch、async 误用、SQL 拼接、泄露密钥）；前端可加 `Deslint`（设计一致性/a11y）
- 安全：`eslint-plugin-security`、`semgrep`
- 依赖/密钥：`trivy fs .` / `gitleaks detect`

### Go
- `go vet ./...` + `staticcheck ./...` + `golangci-lint run`

### Rust
- `cargo clippy -- -D warnings` + `cargo fmt --check` + `cargo test`

### Java / Kotlin
- Error Prone、SpotBugs、`detekt`(Kotlin)；架构：`ArchUnit`（把分层规则写成测试）

## 架构约束（把架构判断变可执行）
- Java: `ArchUnit` / `ArchUnitNET`
- TS/JS: `eslint-plugin-boundaries`、`dependency-cruiser`
- PHP: `deptrac`；Python: `import-linter`
- 原则：定义"哪层能依赖哪层"，违规即测试失败

## 接入流程
1. 先确认项目现有检查器（看 package.json / pyproject.toml / Makefile / CI 配置）。
2. 缺就装最小集合（见上；本机已装：semgrep、gitleaks、trivy、sqlfluff、promptfoo、pa11y、mypy、monkeytype 等，按需使用）。
3. 把"改完必跑"的命令写进 AGENTS.md 收尾清单。
4. 有 CI 就本地先跑同一套（`nektos/act` 可在本地跑 GitHub Actions）。

## 报告
每条检查器一行：`<命令> → PASS/FAIL`。任何 FAIL 都不算完成；不允许"这个不影响"式放过，要么修，要么显式记入风险。
