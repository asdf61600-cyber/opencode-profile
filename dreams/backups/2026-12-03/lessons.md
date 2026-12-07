---
title: 接入踩坑记录
updated: 2026-11-28
sources:
  - engram:2(config/opencode-memory-stack)
  - ~/.opencode/bin/everos-mcp-keyword.py
  - ~/.opencode/bin/memory-keep.json
  - AGENTS.md
  - everos:ep_20261127_00000002
  - everos:af_20261127_00000007
  - everos:af_20261127_00000008
  - everos:af_20261127_00000009
  - everos:af_20261127_00000010
  - everos:af_20261127_00000011
  - everos:af_20261127_00000012
  - everos:af_20261127_00000019
  - everos:af_20261127_00000020
  - everos:af_20261127_00000021
---

# 接入踩坑记录

## EverOS

- **search_memory hybrid 422**：everos-mcp 0.2.0 默认 hybrid 检索依赖 embedding，本机 EverOS `embed:false`，请求返回 422。解法：shim `everos-mcp-keyword.py` 强制 keyword-only（BM25），MCP 配置走该 shim 而非直连（everos:af_20261127_00000013, 2026-11-27）。
- **无记忆级 TTL**：EverOS 不提供单条记忆过期，只能靠外部遗忘/归档脚本管理生命周期。
- **flush 接口怪癖**：`/api/v2/memory/flush` 在 1.7.1 没有 session_id 概念，monthly 脚本改为扫最近 7 天 Markdown 提取 session_id（或 `-FlushSessionId`/`-SkipFlush`）。

## engram

- **无 TTL**：`review_after` 只是复习提醒字段，不会自动过期；遗忘必须外部驱动。
- **DB 有 WAL**：`engram.db-wal` 较大属正常；只读访问务必用 `mode=ro` URI，避免锁冲突。

## 脚本与编码

- **keep.json 必须 ASCII-only**：PowerShell 5.1 会把无 BOM 的 UTF-8 按 ANSI 误读，中文直接损坏；文件内用 `\uXXXX` 转义（schema 里有 `encoding_note`）。
- **PS1 脚本输出乱码**：终端 GBK 显示中文注释乱码是显示问题，文件本身 UTF-8；脚本开头已设 `[Console]::OutputEncoding = UTF8`。
- **engram.exe stats 附带 GitHub 403**：`Could not check for updates` 是版本检查限流，无害，可忽略或设 `GH_TOKEN`。

## 流程

- 删除前必须先备份（`~/.memory-archive`）；L0/pinned/keep 清单永不自动删；危险删除默认 report-only，归档优先（everos:af_20261127_00000020, 2026-11-27）。
- keep.json 损坏时 memory-forget.py 直接非 0 中止——这是有意设计，修复 JSON 而不是绕过。
- **多 Agent 编排验收模式**（2026-11-27 记忆系统改进实战）：显式任务拆分 → 子 Agent 并行但文件范围隔离（每个子 Agent 明确文件边界、只读/可写范围和验收命令）→ 信任前独立复验 → 发现缺陷打回 → 再验证。该次验收抓到 memory-keep.json 在 PS 5.1 解析失败、hybrid 422、Dream 日期解析器三类缺陷，最终 engram stats 不变、EverOS health ok（everos:ep_20261127_00000002, everos:af_20261127_00000007–af_20261127_00000021, 2026-11-27）。
