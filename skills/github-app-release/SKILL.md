---
name: github-app-release
description: 把任意桌面程序（Windows / macOS / Linux）整理并打包成安装包，用 GitHub Actions 云端构建（本地无需对应平台机器），发布到 GitHub Releases，顺带做开源整理（README/LICENSE/公开仓库）。macOS 只是其中一条平台分支。Use when 要发版、打包、出 exe/dmg/AppImage、把程序发布到 GitHub、开源到 GitHub、打 v* 标签自动发版、没有 Mac 却要出 mac 安装包、没有某平台机器却要构建该平台产物。
---

# 发版打包到 GitHub（多平台总流程）

## 一句话
一套「源码 → 各平台构建 → 聚合发布到 GitHub Release」的通用流程。**macOS 只是其中一条平台分支**，Windows / Linux 与它并列。打 `v*` 标签即自动出包并发版；本地无需拥有对应平台的机器。

## 什么时候用
- 有个程序（Python / Electron / Swift / …），要打成安装包发到 GitHub Releases。
- 手上没有某平台机器（比如只有 Windows）却要出该平台产物 → 用 GitHub 托管运行机。
- 顺便开源：整理干净、加 LICENSE / README、转公开。

## 不适用
- 纯 Web 部署（走 Vercel / Pages）。
- 需要「官网双击无提示安装」的正式签名/公证（需 Apple 开发者证书 / Windows 代码签名证书）——本流程只做 ad-hoc 签名，首次需右键/信任。

## 第 0 步：先认清两件事
1. **平台矩阵**：要发哪些平台？（Windows / macOS / Linux）→ 决定流水线里有哪些 job。
2. **技术栈与构建命令**：怎么从源码产出可执行/安装包？见下表。

| 技术栈 | Windows | macOS | Linux |
|---|---|---|---|
| Python(GUI) | `pyinstaller --onefile --windowed x.spec` | `pyinstaller --windowed` → `.app` → `hdiutil` 出 dmg | `pyinstaller --onefile`（或 AppImage） |
| Electron | `electron-builder --win nsis` | `--mac dmg` | `--linux AppImage` |
| Swift / Xcode | — | `xcodebuild` → `.app` | — |
| 已有产物 | 直接把文件 `upload-artifact` 即可 | 同 | 同 |

Python 的 macOS / Windows 分支有现成模板（`templates/`），照抄改顶部变量即可。

## 通用流水线（GitHub Actions 三层结构）
```
jobs:
  windows  ─┐
  macos    ─┼─>  release (needs: 全部平台)  ──>  汇总产物 → gh release create
  linux    ─┘        （仅打 tag 时执行）
```
- 每个平台 job：装依赖 → 跑构建 → `actions/upload-artifact`（各起名 `windows-exe` / `macos-dmg` …）。
- `release` job：`needs` 所有平台；**逐个按 `name` 下载 artifact 到同一目录**；再 `gh release create ... --repo "$GITHUB_REPOSITORY"`。
- 完整模板：`templates/release.yml`。

## 仓库 / 发版操作（gh 命令）
前置：装 `gh`（`winget install --id GitHub.cli -e` 或 brew），`gh auth login`（设备码授权）。
```bash
gh repo create <名字> --private --source . --remote origin --push   # 需要公开就 --public
git tag -a v1.0.0 -m v1.0.0 && git push origin v1.0.0              # 触发构建 + 发版
gh run watch                                                        # 看进度
gh release view v1.0.0 --json assets --jq '.assets[].name'          # 确认每个平台附件都在
# 开源：
gh repo edit <owner>/<repo> --visibility public --accept-visibility-change-consequences \
  --description "一句话简介" --add-topic macos --add-topic windows --add-topic python
```

## 各平台分支要点
### macOS 分支（`templates/build_macos.sh`）
- `pyinstaller --windowed --name App entry.py` → `dist/App.app`。
- tkinter 程序要**带 tk 的 Python**：CI 里 `brew install python@3.12 python-tk@3.12`。
- ad-hoc 签名：`codesign --force --deep --sign - App.app`（降阻力，不等于公证）。
- 打 dmg：`hdiutil create -volname App -srcfolder <stage> -ov -format UDZO App.dmg`（stage 里放 `.app` + 指向 `/Applications` 的软链）。
- 架构：`macos-latest` = arm64；老 Intel 用 `macos-15-intel`；要全覆盖用 matrix 各出一包。**arm64 包不能跑在 Intel 上**，x86_64 包能靠 Rosetta 在两者跑。

### Windows 分支（`templates/windows.spec` + `templates/build_win.bat`）
- PyInstaller onefile：`--onefile --windowed`。
- 第三方包（customtkinter / tkinterdnd2 等）用 `collect_all()` 收数据文件，**别写死本机绝对路径**。
- 运行机 `windows-latest`（标准、免费）。
- PyInstaller 产物易被杀软误报 → README 提示「加信任」。

### Linux 分支（可选）
- `runs-on: ubuntu-latest`；PyInstaller onefile 或 AppImage（`linuxdeploy` / `appimagetool`）。

## 开源整理清单（公开前逐条过）
- [ ] `LICENSE`（MIT / Apache-2.0 / GPL，按需）。
- [ ] `.gitignore`：`build/ dist/ .venv*/ __pycache__/ *.exe *.dmg`。
- [ ] `.gitattributes`：`*.sh`/`*.command` `eol=lf`、`*.bat` `eol=crlf`、图片/二进制 `binary`。
- [ ] **剔除杂物**：实验脚本、`*.bak*`、旧 exe、build 缓存、`.workbuddy/` 等内部目录。
- [ ] **扫本机路径/密钥**：grep `C:\\Users`、`/Users/`、`token/secret/password`、`.env`；把 spec/脚本里写死的绝对路径改成通用写法。
- [ ] **README 写清**：这是什么/为什么/截图/下载/使用/验证/从源码构建/已知限制。
- [ ] 公开前确认没有**公司/个人敏感截图或姓名**（水印、内部文档）会被公开。
- [ ] 转公开 + 补 description / topics。

## 坑清单（都踩过，逐条核对）
- [ ] **运行机标签会退役**（`macos-14` 于 2026-11 退役）→ 用 `macos-latest` / `macos-15` / `macos-15-intel`。报 `configuration ... not supported` 多半是标签过期。
- [ ] 顶层 `permissions: { contents: write }`，否则发 Release 会 403。
- [ ] **release job 没有 checkout 时 `gh` 报 `not a git repository`** → `gh release create` 加 `--repo "$GITHUB_REPOSITORY"`（或给该 job 加 `actions/checkout`）。
- [ ] **`download-artifact` 不给 `name` 会按 artifact 名建子目录**，导致上传到 Release 的是一堆目录 → 每个平台按 `name` 单独下载到同一 `path`。
- [ ] 发版只在 tag 触发：`on.push.tags: ['v*']` + release job `if: startsWith(github.ref, 'refs/tags/')`。
- [ ] 计费：私有库 macOS ≈ $0.062/分钟（从每月包含额度扣）；**公开库标准运行机免费**。
- [ ] 私有库 Release 链接需登录 + 权限；对外下载要么直接发文件、要么加协作者、要么公开仓库。
- [ ] Windows `.bat` 用 CRLF、macOS `.sh/.command` 用 LF（靠 `.gitattributes` 控）。

## 验收（怎么算成了）
1. 各平台 job 全绿，artifact 都能下到。
2. `gh release view vX --json assets` 能看到每个平台的包。
3. **每个平台在真机上各跑一次**：安装/双击 → 用真实功能验证。**构建成功 ≠ 功能正确**，别跳这步。

## 模板索引（`templates/` 下，复制改）
- `release.yml` — 多平台聚合工作流（windows + macos + release，Linux 分支注释）。
- `build_macos.sh` — macOS：PyInstaller → `.app` → ad-hoc 签名 → `.dmg`。
- `windows.spec` — Windows：PyInstaller onefile 配置（`collect_all` 收第三方数据）。
- `build_win.bat` — Windows 一键构建脚本。
