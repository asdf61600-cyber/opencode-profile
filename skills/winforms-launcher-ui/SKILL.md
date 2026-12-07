---
name: winforms-launcher-ui
description: C# WinForms 手写启动器改 UI 专项：定位 UiKit/LauncherGui 组件、DPI 与布局坑、快速预览、增量编译与版本备份。用于改 .NET WinForms 启动器样式、按钮/窗口层级、DPI 缩放问题、"启动器改了很多版还不满意"。
---

# C# WinForms 启动器改 UI 专项

## 什么时候用
- 改 .NET WinForms 启动器/桌面工具的样式、按钮、布局、窗口层级。
- 遇到 DPI 缩放、控件错位、闪烁、字体不对。
- 主人抱怨"启动器改了很多版还不满意"。

## 先摸清结构（不要一上来改）
典型文件分工（以某项目为例，按实际 grep 确认）：
- `LauncherGui.cs`（可能很大，主窗体/控件搭建）
- `UiKit.cs`（自绘控件 / 统一样式方法）
- `LauncherShell.cs` / `LauncherShell.Pages.cs`（壳与分页）
- `LogKit.cs`（日志面板）
- `build-uiXXX.cmd`（各版本编译脚本）

动作：`grep` 目标控件名/方法名定位到具体文件与行，**只读那一段**，别整份 370KB 读进来。

## 常见坑（踩过就别再踩）
1. **DPI 缩放**：`AutoScaleMode`、`app.manifest` 的 dpiAware、字体用 pt 还是 px——错一个就全错位（项目里一堆 `.bak-dpi` 就是证据）。改前先确认当前 DPI 方案。
2. **布局控件**：优先 TableLayoutPanel/FlowLayoutPanel/Anchor/Dock，少用绝对坐标；改尺寸先看是谁在撑。
3. **重绘闪烁**：自绘控件要 `DoubleBuffered`，否则拖动/resize 闪。
4. **字体缺失**：指定字体前确认系统装了（如 Montserrat 曾缺），否则回退字体让布局变形。

## 快速预览（治"改一点就整包重编译"）
- 把要调的**单个控件/窗体抽成一个最小 Form**（十几行）单独跑，先看效果，定稿再放回大文件。
- 或用截图 + 数值（颜色/尺寸/间距）先确认，不用每次真编译整包。
- 一次只改一个维度（颜色 / 尺寸 / 间距 / 布局），改完编译看一眼再下一步。

## 版本与回滚
- 改前备份目标 `.cs`（带时间戳），保留可回滚。
- 编译产物沿用项目现有命名（如 `build-uiXXX.cmd` 递增），别覆盖旧的可运行版。
- 交付说明写清：改了哪个文件、哪个控件、编译命令、产物路径。

## 与 UI 改造工作流的关系
- 流程闸门走 `client-ui-change`（先 2–3 方案选定再改）。
- 视觉基线走 `client-ui-baseline`。
