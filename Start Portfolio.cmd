@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>&1
if errorlevel 1 (
 echo Please install Node.js 22.13 or newer and reopen this file.
 pause
 exit /b 1
)
if not exist "node_modules\next\dist\bin\next" (
 echo Installing project dependencies for the first run...
 call npm.cmd ci --no-audit --no-fund
 if errorlevel 1 goto failed
)
echo Keep this window open while you review the portfolio.
node launch-preview.cjs
if errorlevel 1 goto failed
exit /b 0
:failed
echo The preview could not start. See the message above.
pause
exit /b 1
