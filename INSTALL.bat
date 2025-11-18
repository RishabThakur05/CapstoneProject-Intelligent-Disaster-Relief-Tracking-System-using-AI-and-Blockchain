@echo off
echo ========================================
echo Disaster Relief System - Installation
echo ========================================
echo.

echo [1/5] Installing root dependencies...
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install root dependencies
    pause
    exit /b 1
)
echo ✓ Root dependencies installed
echo.

echo [2/5] Installing backend dependencies...
cd backend
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install backend dependencies
    pause
    exit /b 1
)
echo ✓ Backend dependencies installed
echo.

echo [3/5] Installing frontend dependencies...
cd ..\frontend
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install frontend dependencies
    pause
    exit /b 1
)
echo ✓ Frontend dependencies installed
echo.

cd ..

echo [4/5] Setting up environment files...
if not exist backend\.env (
    copy backend\.env.example backend\.env
    echo ✓ Backend .env created
) else (
    echo ✓ Backend .env already exists
)

if not exist frontend\.env (
    copy frontend\.env.example frontend\.env
    echo ✓ Frontend .env created
) else (
    echo ✓ Frontend .env already exists
)
echo.

echo [5/5] Installation complete!
echo.
echo ========================================
echo Next Steps:
echo ========================================
echo 1. Make sure MongoDB is running
echo 2. Edit backend\.env with your settings
echo 3. Run: cd backend ^&^& node scripts\seedData.js
echo 4. Run: npm run dev (to start both servers)
echo.
echo For detailed instructions, see QUICK_START.md
echo ========================================
echo.
pause
