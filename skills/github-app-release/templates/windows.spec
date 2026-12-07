# -*- mode: python ; coding: utf-8 -*-
# Windows 分支：PyInstaller onefile 打包配置
# 复制到仓库 windows/TagFiles.spec，按需改「配置区」。
# 不写死本机路径：第三方包的数据文件用 collect_all 自动收集。

from PyInstaller.utils.hooks import collect_all

# ── 配置区 ──
ENTRY = 'app.py'
NAME = 'TagFiles'
COLLECT_PACKAGES = ('customtkinter', 'tkinterdnd2')   # 需要收数据文件的第三方包
EXTRA_HIDDEN = ['PIL._tkinter_finder']                # 额外隐藏导入
# ───────────

datas, binaries, hiddenimports = [], [], []
for _pkg in COLLECT_PACKAGES:
    _d, _b, _h = collect_all(_pkg)
    datas += _d
    binaries += _b
    hiddenimports += _h
hiddenimports += EXTRA_HIDDEN

a = Analysis(
    [ENTRY],
    pathex=[],
    binaries=binaries,
    datas=datas,
    hiddenimports=hiddenimports,
    hookspath=[],
    hooksconfig={},
    runtime_hooks=[],
    excludes=[],
    noarchive=False,
    optimize=0,
)
pyz = PYZ(a.pure)

exe = EXE(
    pyz,
    a.scripts,
    a.binaries,
    a.datas,
    [],
    name=NAME,
    debug=False,
    bootloader_ignore_signals=False,
    strip=False,
    upx=True,
    upx_exclude=[],
    runtime_tmpdir=None,
    console=False,
    disable_windowed_traceback=False,
    argv_emulation=False,
    target_arch=None,
    codesign_identity=None,
    entitlements_file=None,
)
