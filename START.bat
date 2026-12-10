@echo off
cd /d "%~dp0"
for /d %%D in ("%LOCALAPPDATA%\AMMC-node\node-v*-win-x64") do if exist "%%~D\node.exe" set "PATH=%%~D;%PATH%"
where node >nul 2>nul || (echo Install Node.js 22 or newer. & pause & exit /b 1)
if not exist node_modules\vite (call npm ci || (echo Installation failed. & pause & exit /b 1))
call npm run dev -- --host 127.0.0.1 --port 5180 --strictPort --open
if errorlevel 1 pause

