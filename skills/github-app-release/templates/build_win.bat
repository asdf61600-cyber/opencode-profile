@echo off
REM ============================================================
REM  Windows 一键构建（需要 Python 3.10+）
REM  复制到仓库 windows/ 目录，按需改 spec 名。产物在 dist\
REM ============================================================
cd /d "%~dp0"

echo [1/3] 安装依赖...
python -m pip install --upgrade pip
python -m pip install -r requirements.txt pyinstaller
if errorlevel 1 goto :err

echo [2/3] 打包...
python -m PyInstaller --noconfirm --clean TagFiles.spec
if errorlevel 1 goto :err

echo [3/3] 完成！产物: %~dp0dist
pause
exit /b 0

:err
echo 构建失败，见上方报错。
pause
exit /b 1
