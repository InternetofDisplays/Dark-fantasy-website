@echo off
REM Simple script to start a local web server for development (Windows)

echo 🌐 Starting local web server...
echo 📁 Serving files from: %CD%
echo.

REM Check if Python is available
python --version >nul 2>&1
if %errorlevel% == 0 (
    echo ✓ Using Python
    echo 🔗 Open your browser to: http://localhost:8000
    echo 📄 Main page: http://localhost:8000/index.html
    echo 📜 Lore page: http://localhost:8000/lore.html
    echo 🗺️  Map page: http://localhost:8000/map.html
    echo.
    echo Press Ctrl+C to stop the server
    echo.
    python -m http.server 8000
) else (
    echo ❌ Python not found!
    echo Please install Python from https://www.python.org/downloads/
    echo Make sure to check "Add Python to PATH" during installation
    pause
)
