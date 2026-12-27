@echo off
chcp 65001 >nul
title DGT Master - 西班牙驾照学习软件
echo ====================================================
echo   DGT Master · 西班牙驾照 Permiso B 互动学习软件
echo ====================================================
echo.
where python >nul 2>&1
if %errorlevel%==0 (
  echo [1/2] 正在启动本地轻量服务 http://localhost:8765 ...
  echo [2/2] 浏览器即将自动打开。学习期间请保持此窗口开启，关闭即退出。
  echo.
  start "" "http://localhost:8765"
  python -m http.server 8765
) else (
  echo 未检测到 Python，直接用浏览器打开本地页面...
  start "" "%~dp0index.html"
)
