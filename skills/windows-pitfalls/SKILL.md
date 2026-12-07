---
name: windows-pitfalls
description: Windows 平台开发踩坑清单——同一份代码在 Windows 上反复失败、命令报错、文件被占用、中文乱码、换行混乱时用。适用于在 Windows 上写/改脚本、Node、Python、shell 命令、跨平台工具时提前规避。
---

# Windows 踩坑清单

背景：本机是 Windows + PowerShell。很多在 Linux/mac 上理所当然的写法在 Windows 会炸，导致"改一次坏一次、反复重试"。

## 命令与 shell
- 优先用 PowerShell 语法；**不要用 `&&` 链接命令**（PowerShell 5 不支持），用 `;` 或分步。
- 路径含空格/中文必须加引号。
- 反斜杠既是路径分隔符又是转义符：正则/字符串里注意，路径用 `Join-Path` 或字面量。
- 临时目录用 `$env:TEMP` / `$env:LOCALAPPDATA`，不要写 `/tmp`。

## 编码（最常导致"乱码"）
- 老 `cmd.exe` 默认代码页可能是 GBK，中文输出乱码：先 `chcp 65001` 或强制 UTF-8。
- Python 脚本设 `PYTHONUTF8=1` / `PYTHONIOENCODING=utf-8`。
- PowerShell 5 写文件默认可能是 UTF-16：写文本用
  `[System.IO.File]::WriteAllText($p,$s,(New-Object System.Text.UTF8Encoding($false)))`。

## 换行
- Windows CRLF vs Unix LF 会造成"整文件 diff"。项目里放 `.gitattributes`（`* text=auto eol=lf`）或 `.editorconfig` 统一。

## 进程调用（Node）
- 不要裸用 `child_process.spawn` / `exec`（Windows 与 POSIX 的行为、退出码、shell 解析不同）→ 用 `cross-spawn` 或 `execa`。
- 环境变量写法 `FOO=bar cmd` 在 Windows 失败 → 用 `cross-env`。
- `mkdir -p` → `fs.mkdirSync(p,{recursive:true})` 或 `make-dir`；`rm -rf` → `rimraf`。
- 信号：Windows 没有 POSIX 信号，`SIGTERM` 常退化成强杀。

## 文件锁（很常见）
- Windows 上文件被进程占用时**无法删除/覆盖**（字体、exe、日志）。遇到 `IOException: 文件正被另一进程使用`：先关掉占用进程，或"复制到新文件名再替换"。
- 安装字体等需先释放句柄。

## 权限
- 需管理员权限的操作（写 `C:\Windows`、装服务、改 HKLM 注册表）普通用户会失败；用户级操作写 `HKCU` / `%LOCALAPPDATA%`。

## 速查表
| 目的 | ❌ 别用 | ✅ 用 |
|---|---|---|
| 链命令 | `cmd1 && cmd2` | `cmd1; cmd2`（PowerShell） |
| 设环境变量 | `FOO=bar cmd` | `$env:FOO="bar"; cmd` |
| 建目录 | `mkdir -p x` | `New-Item -ItemType Directory -Force x` |
| 删目录 | `rm -rf x` | `Remove-Item x -Recurse -Force` |
| 查端口 | `lsof -i:3000` | `Get-NetTCPConnection -LocalPort 3000` |
| 解压 zip | `unzip x.zip` | `Expand-Archive x.zip -DestinationPath out` |

## 纪律
改跨平台脚本前，先问：这行在 PowerShell 下会怎样？不确定就先小规模试跑，别整段改完再发现报错。
