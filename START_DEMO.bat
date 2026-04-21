@echo off
echo =======================================
echo   RAPIDO - Client Demo Startup
echo =======================================
echo.

echo [1/2] Starting Backend API (port 5000)...
start "RAPIDO Backend" cmd /k "cd /d %~dp0backend && npm run dev"

echo Waiting for backend to initialize...
timeout /t 4 /nobreak > nul

echo [2/2] Starting Admin Dashboard (port 3000)...
start "RAPIDO Admin Dashboard" cmd /k "cd /d %~dp0admin-dashboard && npm start"

echo.
echo =======================================
echo   Services starting up...
echo   Backend:   http://localhost:5000
echo   Dashboard: http://localhost:3000
echo.
echo   Login: admin@rapido.com / admin123
echo =======================================
pause
