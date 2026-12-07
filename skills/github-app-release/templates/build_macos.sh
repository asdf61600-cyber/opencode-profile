#!/bin/bash
# =============================================================================
# macOS 分支：Python(GUI) 程序 → .app → ad-hoc 签名 → .dmg
# 在 macOS 上运行（GitHub 的 mac 运行机或一台 Mac）。
# 复制到仓库 macos/ 目录，按需改「配置区」。
# 注：默认按 tkinter GUI 写；PyQt/PySide 等把 tkinter 检查那段去掉即可。
# =============================================================================
set -euo pipefail
cd "$(dirname "$0")"

# ── 配置区（按项目改）──
APP_NAME="TagFiles"
ENTRY="tagfiles_gui.py"
BUNDLE_ID="com.example.app"
# ─────────────────────────

echo "==> 找带 tkinter 的 Python3"
PY=""
for c in python3 python3.12 python3.11 python3.10 python; do
    if command -v "$c" >/dev/null 2>&1 && "$c" -c "import tkinter" >/dev/null 2>&1; then
        PY="$(command -v "$c")"; break
    fi
done
[ -n "$PY" ] || { echo "❌ 需要带 tkinter 的 Python3：brew install python@3.12 python-tk@3.12"; exit 1; }
echo "    使用: $PY ($("$PY" --version 2>&1))"

echo "==> venv + PyInstaller"
rm -rf .venv-build
"$PY" -m venv .venv-build
# shellcheck disable=SC1091
source .venv-build/bin/activate
python -m pip install --upgrade --quiet pip
python -m pip install --quiet "pyinstaller>=6.0"

echo "==> 打包 .app"
rm -rf build dist "$APP_NAME.dmg"
python -m PyInstaller --noconfirm --clean --windowed \
    --name "$APP_NAME" \
    --osx-bundle-identifier "$BUNDLE_ID" \
    "$ENTRY"

APP="dist/$APP_NAME.app"
[ -d "$APP" ] || { echo "❌ 未生成 $APP"; exit 1; }

echo "==> ad-hoc 签名（正式对外分发建议 Apple 开发者证书公证）"
codesign --force --deep --sign - "$APP" 2>/dev/null && echo "    已签名" || echo "    ⚠️ 签名失败，首次右键打开即可"

echo "==> 打包 .dmg"
STAGE="dist/dmg_stage"
rm -rf "$STAGE"; mkdir -p "$STAGE"
cp -R "$APP" "$STAGE/"
ln -s /Applications "$STAGE/Applications"
hdiutil create -volname "$APP_NAME" -srcfolder "$STAGE" -ov -format UDZO "$APP_NAME.dmg" >/dev/null
rm -rf "$STAGE"

echo ""
echo "✅ 完成：$(pwd)/$APP_NAME.dmg"
ls -lh "$APP_NAME.dmg"
