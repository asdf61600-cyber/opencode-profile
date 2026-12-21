---
name: architectural-boundary-check
description: 把架构规则写成可执行检查，防止模块边界被侵蚀。适用：项目没有分层约束、agent 经常跨层调用、想阻止「UI 直接访问数据库」这类违规、需要在 CI 里挡住依赖方向的破坏。当用户说「架构检查」「依赖方向」「防止循环依赖」「分层约束」「模块边界」「import 规则」时使用。与 deterministic-quality-gates 配套：那个管 lint/类型/测试，这个专管依赖与分层。
---

# 架构边界检查

## 为什么这条最值钱

代码库的隐性规则（哪层能调哪层、哪个模块不许被谁 import）通常只存在于人的脑子里。一旦没人写下来，agent 会照它看到的代码抄——包括抄错的那些。于是坏范式会自我复制。

把架构规则变成**退出码**，agent 就不可能抄错，因为抄错当场就红。

## 四步落地

### 1. 先画出允许的依赖方向

写成一个表，不要写在脑子里：

```
ui        -> app        (允许)
app       -> domain     (允许)
domain    -> (无)       (底线，谁都不许依赖它)
infra     -> domain     (允许)
domain    -> infra      (禁止)
ui        -> infra      (禁止)
```

### 2. 选工具（按语言）

| 语言 | 工具 | 写法 |
|---|---|---|
| TypeScript / JS | `dependency-cruiser` | `.dependency-cruiser.js`，规则即禁则 |
| TypeScript / JS | `eslint-plugin-boundaries` | eslint 配置里按目录分层 |
| Python | `import-linter` | `pyproject.toml` 里写 contracts |
| Java / Kotlin | `ArchUnit` / `detekt` | 写成单元测试，违规即失败 |
| C# | `ArchUnitNET` | 同上 |
| Go | `go-arch-lint` 或自写 `go list -deps` 断言 | CI 脚本 |
| Rust | `cargo-deny` + 自写 clippy 规则 | 模块可见性靠 `pub(crate)` |

### 3. 配最小可跑的规则（示例：dependency-cruiser）

```js
// .dependency-cruiser.js
module.exports = {
  forbidden: [
    { name: 'no-domain-to-infra',
      severity: 'error',
      from: { path: '^src/domain' },
      to:   { path: '^src/infra' } },
    { name: 'no-ui-to-infra',
      severity: 'error',
      from: { path: '^src/ui' },
      to:   { path: '^src/infra' } },
    { name: 'no-circular',
      severity: 'error',
      from: {},
      to:   { circular: true } },
  ],
  options: { doNotFollow: { path: 'node_modules' } },
};
```

跑 `npx depcruise src --config .dependency-cruiser.js`，退出码非 0 即违规。

### 4. 接进收尾清单

在项目 `AGENTS.md` 或 CI 里加一行，让它成为「改完必跑」：

```
架构检查: npx depcruise src --config .dependency-cruiser.js
```

## 循序渐进（不要一次上全套）

1. 先只加 `no-circular`（循环依赖），这个几乎零误报，立刻有价值。
2. 再按当前实际分层加一条「底线不许被依赖」。
3. 最后才收紧到细粒度分层。

一次加太多规则会让老代码全红，结果就是被注释掉——等于没做。

## 硬规矩

- 规则文件必须进版本库，且写清每条规则的理由（注释一行）。
- 新增违规不许用 `// eslint-disable` 或 ignore 绕过；要绕过必须写进白名单文件并注明原因与负责人。
- 报告格式：`<规则名> → PASS/FAIL（违规 N 处，文件列表）`。
- 只测了部分目录就写清测了哪些，不许说「架构已全面合规」。

## 与 deterministic-quality-gates 的分工

- `deterministic-quality-gates`：lint、类型、安全、测试，管「代码写得对不对」。
- 本技能：依赖方向、分层、循环，管「结构连得对不对」。
- 两者都进同一份收尾清单，都是退出码判胜负。
