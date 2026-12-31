# 进化任务排期（2026-12-30 主人批准）

## 任务清单

### T1. P1-1 结果台账（本周）
- 目标：建 `~/.opencode/bin/outcomes.jsonl`，记录目标/验收命令/结果/失败原因/证据路径
- 字段设计：{ts, task, goal, verify_cmd, result, fail_reason, evidence}
- 验收：写 3 条真实记录（含本会话的），脚本可解析

### T2. 恢复每周日复盘（本周）
- 目标：每周日跑一次复盘：更新 evolution-charter 状态表 + 失败聚成提案
- 落地：写 `memory-review-weekly.ps1` + 计划任务 MemoryReview-Weekly（周日 20:00）
- 验收：任务注册成功，手动跑一次出报告

### T3. P0-3 重复错误转检查器（本周）
- 错误清单（本会话实测）：
  1. 单次工具调用参数过长被截断（write/edit/execute 都中过）
  2. engram mem_save 缺 title 必填参数
  3. execute 里用了 setTimeout（Code Mode 没有 timers）
  4. 浏览器读不了工作区外文件（.archify 隐藏目录）
- 检查器方案：写 `~/.opencode/bin/pre-write-check.py` 之类，或写成 skill 规则
- 验收：每个错误有对应检查/规则，重跑不复发

## 原则
- 全部做成「能运行的工具」，不是文档口号
- 每项完成给证据（命令+输出）