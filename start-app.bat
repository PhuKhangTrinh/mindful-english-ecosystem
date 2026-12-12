@echo off
setlocal
cd /d "%~dp0"

title Mindful English Ecosystem (MindfulTalk AI) - Port 3050
echo ============================================================
echo   Mindful English Ecosystem (MindfulTalk AI)
echo   Starting local server on http://localhost:3050 ...
echo ============================================================
echo.

if not exist "node_modules\" (
  echo [1/2] Installing dependencies ^(first-time setup^)...
  call npm install
  if errorlevel 1 (
    echo Failed to install dependencies. Please make sure Node.js is installed.
    pause
    exit /b 1
  )
)

echo [2/2] Launching browser at http://localhost:3050 in a few seconds...
start "" /b cmd /c "timeout /t 4 /nobreak >nul & start http://localhost:3050"

call npm run dev -- -p 3050
pause
