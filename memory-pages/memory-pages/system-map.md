---
title: 系统说明书（一页纸）
updated: 2026-11-29
sources:
  - AGENTS.md
  - engram
  - EverOS
  - memory-pages
---

# 系统说明书（一页纸）

> 一句话：OpenCode 是前台管家，magpie 是模型网关，engram / EverOS 是长期记忆，定时任务是夜班，看护任务负责自愈。

## 一张图

```
你
 ↓
OpenCode（前台 + 调度 + 工具箱）
 ├─ 大脑：magpie 网关 → 模型 group/never-stuck
 ├─ 身份：AGENTS.md（你是谁、你的偏好）
 ├─ 记忆：engram（事实档案） + EverOS（经历日记） + memory-pages（摘要册）
 ├─ 工具：browse / playwright / migrationpilot / engram / everos
 └─ 自动化：03:30 做梦、06:00 抓新闻、06:05 播报、每周/月清理
```

## 五大块

| 块 | 是什么 | 坏了会怎样 |
|---|---|---|
| 前台 | OpenCode 桌面版 | 打不开、对话不了 |
| 大脑 | magpie 网关 + 模型 | 能打开但答不了 |
| 身份 | `AGENTS.md` | 我会不知道叫你主人、不知道你的偏好 |
| 记忆 | engram（事实）、EverOS（经历）、memory-pages（摘要） | 想不起以前的决定和做法 |
| 自动化 | 计划任务 + 看护任务 | 不整理、不播新闻、服务挂了不自愈 |

## 一天怎么运转

- 03:30 夜间 Dream：整理记忆、更新页面、写梦境日志。
- 06:00 抓 AIHOT 新闻，写 `news/latest.md`。
- 06:05 在当前会话播报，并打开全文。
- 每周 / 每月：备份、归档、生成清理候选；默认不自动删。
- 全天：magpie 和 EverOS 每 15 分钟被看护一次，挂了会拉起。

## 重启后

- 自动：magpie（登录自启 + 看护）、EverOS（登录自启 + 看护）。
- 要你打开：OpenCode 桌面版；打开后它拉起 engram / browse / playwright / migrationpilot 等子进程。
- 定时任务：重启后仍在；电脑注销时不跑，锁屏一般会跑。
- 记忆：都在硬盘上，不随重启消失。

## 三个自检

```powershell
# 1) 两个关键端口是否在听
Get-NetTCPConnection -State Listen | Where-Object { $_.LocalPort -in 8000,3425 } | Select LocalPort

# 2) 五个 MCP 是否都连上
& "$env:USERPROFILE\.opencode\bin\opencode.exe" mcp list

# 3) EverOS 是否健康
Invoke-RestMethod http://127.0.0.1:8000/health
```

看到五个 `connected`、两个端口都 `OPEN`、health 是 `ok`，就是正常。

## 撤销开机启动

`Win+R` → 输入 `shell:startup` → 删除 `OpenCode.lnk`。

## 边界

- 看护任务和启动项已注册并验证；**没有做整机重启演练**，所以严格说是“已就位”，不是“重启实测通过”。
- 如果注销电脑，定时任务不会跑；锁屏一般会跑。