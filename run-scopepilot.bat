@echo off
setlocal
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
    echo Node.js was not found. Install Node.js, then try again.
    pause
    exit /b 1
)

where npm >nul 2>nul
if errorlevel 1 (
    echo npm was not found. Reinstall Node.js with npm, then try again.
    pause
    exit /b 1
)

if not exist ".env.local" (
    echo Note: .env.local was not found. Gemini requests need GEMINI_API_KEY in this file.
)

echo Starting ScopePilot at http://localhost:3000
echo Press Ctrl+C to stop the development server.
call npm run dev

if errorlevel 1 (
    echo.
    echo ScopePilot stopped with an error.
    pause
    exit /b 1
)
