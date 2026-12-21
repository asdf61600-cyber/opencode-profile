---
name: router
description: Use for multi-step work that splits into a task graph with dependencies, parallel research or review, or long tasks that must survive a session restart. Plans nodes into tickets.db, dispatches ready nodes to subagents, records results, retries/reassigns/replans failures, and reports with evidence.
---

# Router

任务图调度器：把一个大目标拆成有依赖的节点，按就绪集并行派给子 Agent，状态落盘可续跑。

## 什么时候用

- 任务能拆成 3 个以上节点，且有依赖或可并行的分支
- 长任务需要断点续跑（会话重启后还能接着干）
- 需要失败重试、换人重跑或重新规划
- 多个只读调研/审查可以同时进行

**不要用**：一两步就能完成的小任务，直接做。

## 文件位置

- CLI：`C:\Users\Administrator\.config\opencode\skills\router\router.py`
- 状态库：`C:\Users\Administrator\.config\opencode\tickets\tickets.db`（只新增 `router_*` 表，不动原有表）

## 调度循环（严格执行）

### 1. 建图

```powershell
python router.py init --goal "目标一句话"
python router.py add-node --run RUN --id a --agent scout --kind read --prompt "任务"
python router.py add-node --run RUN --id b --agent implementer --kind write --prompt "任务" --depends-on a --owns "src/x.py"
python router.py validate --run RUN
```

`validate` 必须返回 `{"ok": true}` 才能派工；有错先修图。

### 2. 派工

```powershell
python router.py ready --run RUN
```

- 把 `ready` 里的**所有节点在一条消息里**用 `subagent` 工具并行发出（不要一个一个等）。
- 每派一个之前先 `start`：

```powershell
python router.py start --run RUN --node a
```

- `kind=write` 且 `--worktree` 的节点：先用 `tools.opencode.worktree_create` 建 worktree，把路径写进子 Agent 的派工单，再 `start --worktree-path 路径`。
- 子 Agent 的 `agent` 只能是：`scout`、`implementer`、`reviewer`、`ui-drafter`。

### 3. 记录结果

```powershell
python router.py finish --run RUN --node a --status done --summary "一句话" --result "完整结论" --output-file "产物路径"
python router.py finish --run RUN --node a --status failed --error "失败原因"
```

### 4. 失败恢复（按顺序）

1. 还有次数：`python router.py retry --run RUN --node a`
2. 换个 Agent 更合适：`python router.py reassign --run RUN --node a --agent reviewer`
3. 任务本身要重排：写一个计划 JSON，再

```powershell
python router.py replan --run RUN --node a --file plan.json --reason "原因"
```

`plan.json` 形状：

```json
{"nodes": [
  {"id": "a1", "agent": "scout", "kind": "read", "prompt": "...", "depends_on": []},
  {"id": "b", "agent": "scout", "kind": "read", "prompt": "...", "depends_on": ["a1"]}
]}
```

重规划会：把被回答的失败节点标为 `replanned`、新增或改写计划内节点、把未被带入的 pending 节点标为 `skipped`。有节点在跑时禁止重规划。

### 5. 汇报

```powershell
python router.py resume --run RUN
python router.py report --run RUN
```

所有节点终态、失败都有交代，才算完成。

## 写节点的隔离规则

- 写节点必须声明 `--owns`（逗号分隔路径）或 `--worktree`，二者都没有会被拒绝。
- 两个写节点的文件所有权重叠时，除非一个有依赖关系排在另一个之后，否则 `validate` 报错。
- 同一批并行写节点，`ready` 会自动只放行所有权不冲突的。
- 代码改动节点完成后，必须再派 `reviewer` 复核，才能把整轮报告为完成。
- 绝不允许两个写节点并行改同一个文件。

## 子 Agent 派工单模板

每个节点派工时都用这个形状：

```
目标：<整个 run 的目标>
本节点：<节点 prompt>
边界：只改 <owns 路径>；没有 owns 就是只读，不改任何文件
禁止：不 git commit、不 push、不动边界外的文件
输出格式：结论 + 证据（命令输出/文件/行号）+ 未完成项
验收：<如果有验证命令就写在这里>
```

## 证据纪律

- 每个节点结果标证据等级：测过 > 跑过 > 看过 > 推测。
- 子 Agent 说「完成」只是声明，不是证据；有测试或命令输出的才算数。
- `report` 里的 summary 写事实，不写「应该没问题」。
