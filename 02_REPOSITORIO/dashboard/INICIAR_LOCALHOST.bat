@echo off
title Dashboard EXDIS - Servidor Local
pushd "%~dp0"

set PORT=8080
echo ==============================================
echo   Dashboard EXDIS - Servidor Local
echo   URL: http://localhost:%PORT%
echo   Cierra esta ventana para detener el servidor
echo ==============================================

where npx >nul 2>nul
if %errorlevel%==0 (
    start "" "http://localhost:%PORT%"
    npx -y http-server -p %PORT% -c-1
    goto :fin
)

where python >nul 2>nul
if %errorlevel%==0 (
    start "" "http://localhost:%PORT%"
    python -m http.server %PORT%
    goto :fin
)

echo ERROR: No se encontro Node.js ni Python instalado.
pause

:fin
popd
