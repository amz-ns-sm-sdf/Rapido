@echo off
REM RAPIDO Complete Setup Script for Windows
REM Installs and initializes all services

echo.
echo ====================================
echo RAPIDO - Complete App Setup
echo ====================================
echo.

REM Check Node.js
where node >nul 2>nul
if errorlevel 1 (
    echo [ERROR] Node.js not installed. Please install from https://nodejs.org
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node -v') do set NODE_VERSION=%%i
echo [OK] Node.js found: %NODE_VERSION%

REM Check PostgreSQL
where psql >nul 2>nul
if errorlevel 1 (
    echo [WARNING] PostgreSQL not found. Install from https://www.postgresql.org/download/
    echo Install and add PostgreSQL to PATH, then run this script again.
) else (
    echo [OK] PostgreSQL found
)

echo.
echo Installing dependencies for all services...
echo.

REM Backend
echo [SETUP] Backend...
cd backend
call npm install
echo [OK] Backend dependencies installed
cd ..

REM Passenger App
echo [SETUP] Passenger App...
cd passenger-app
call npm install
echo [OK] Passenger App dependencies installed
cd ..

REM Captain App
echo [SETUP] Captain App...
cd captain-app
call npm install
echo [OK] Captain App dependencies installed
cd ..

REM Admin Dashboard
echo [SETUP] Admin Dashboard...
cd admin-dashboard
call npm install
echo [OK] Admin Dashboard dependencies installed
cd ..

REM Summary
echo.
echo ====================================
echo [SUCCESS] Setup Complete!
echo ====================================
echo.
echo Next Steps:
echo.
echo 1. Backend:
echo    cd backend
echo    (Update .env file with your credentials)
echo    npm run dev
echo.
echo 2. Passenger App (in new terminal):
echo    cd passenger-app
echo    npm start
echo.
echo 3. Captain App (in new terminal):
echo    cd captain-app
echo    npm start
echo.
echo 4. Admin Dashboard (in new terminal):
echo    cd admin-dashboard
echo    npm start
echo.
echo See README.md for detailed setup instructions.
echo.
pause
