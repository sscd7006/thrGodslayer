@echo off
rem THE GODSLAYER: local dev server with live reload (double-click to start, close the window to stop)
cd /d "%~dp0"
start "" http://localhost:8000/
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0dev-server.ps1"
echo.
echo Server stopped. If you see an error above, show it to Claude.
pause
