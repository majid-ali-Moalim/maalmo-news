@echo off
echo Starting Maalmo News Backend...
echo.

REM Check if .env exists
if not exist .env (
    echo ERROR: .env file not found!
    echo Please create .env file with DATABASE_URL and JWT_SECRET
    echo.
    pause
    exit /b 1
)

REM Check if node_modules exists
if not exist node_modules (
    echo Installing dependencies...
    call npm install
)

echo.
echo Starting development server...
echo Backend will be available at: http://localhost:3001
echo.
call npm run start:dev

