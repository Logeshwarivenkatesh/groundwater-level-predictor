@echo off
cd /d "%~dp0"

echo ===============================================
echo Groundwater Predictor Launcher
echo ===============================================
echo.

REM Check if node is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed!
    pause
    exit /b 1
)

REM Check if python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Python is not installed!
    pause
    exit /b 1
)

echo Starting Backend Server...
start "Groundwater Backend" node server.js

echo Waiting 3 seconds for backend to start...
timeout /t 3 /nobreak

echo Starting Frontend Server...
start "Groundwater Frontend" cmd /c "cd frontend && python -m http.server 3000"

echo Waiting 2 seconds for frontend to start...
timeout /t 2 /nobreak

echo.
echo Opening application in browser...
timeout /t 1 /nobreak
start http://localhost:3000

echo.
echo ===============================================
echo SUCCESS! Application is running
echo ===============================================
echo.
echo Backend Server:  http://localhost:5000
echo Frontend Server: http://localhost:3000
echo.
echo DO NOT CLOSE THIS WINDOW - it will close the servers!
echo.
pause
