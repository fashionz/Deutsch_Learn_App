@echo off
rem Inicia la app en http://localhost:8080 (necesario para usar el micrófono)
cd /d "%~dp0"
where node >nul 2>nul
if %errorlevel%==0 (
  start "" http://localhost:8080
  node tools\server.js 8080
  goto :eof
)
where python >nul 2>nul
if %errorlevel%==0 (
  start "" http://localhost:8080
  python -m http.server 8080 --bind 127.0.0.1
  goto :eof
)
echo No se ha encontrado Node.js ni Python. Se abrira index.html directamente (el microfono puede no funcionar).
start "" "%~dp0index.html"
