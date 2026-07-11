@echo off
setlocal enabledelayedexpansion

title Groundwater Predictor - Complete Application Launcher
cd /d "%~dp0"

echo.
echo ===============================================
echo   Groundwater Predictor Launcher
echo ===============================================
echo.

REM Start Backend
echo [1/3] Starting Backend Server on port 5000...
start "Backend - Groundwater Predictor" node server.js
timeout /t 3 /nobreak

REM Start Frontend
echo [2/3] Starting Frontend Server on port 3000...
start "Frontend - Groundwater Predictor" cmd /k "cd frontend && python -m http.server 3000"
timeout /t 2 /nobreak

REM Open Browser
echo [3/3] Opening application in browser...
timeout /t 1 /nobreak
start http://localhost:3000

echo.
echo ===============================================
echo   SUCCESS!
echo ===============================================
echo.
echo Application is now running:
echo - Backend:  http://localhost:5000
echo - Frontend: http://localhost:3000
echo.
echo The page will open automatically in your default browser.
echo Keep the server windows open!
echo.
pause
