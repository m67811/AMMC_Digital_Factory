@echo off
cd /d "%~dp0"
where node >nul 2>nul || (echo Install Node.js 22 or newer. & pause & exit /b 1)
if not exist node_modules\vite (call npm ci || (echo Installation failed. & pause & exit /b 1))
call npm run dev -- --open
if errorlevel 1 pause

