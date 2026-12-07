@echo off
title Hello City
cd /d "%~dp0"
echo Abriendo Hello City... (no cierres esta ventana mientras jugas)
start "" /min cmd /c "npx -y http-server -p 5173 -c-1"
timeout /t 3 /nobreak >nul
start msedge "http://localhost:5173/index.html" || start "" "http://localhost:5173/index.html"
