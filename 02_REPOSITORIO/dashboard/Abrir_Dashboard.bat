@echo off
:: Script ejecutable para iniciar el servidor local y abrir el Dashboard en el navegador

cd /d "%~dp0"
echo ===================================================
echo   Iniciando Dashboard de Evaluacion Revit (Dynamo)
echo ===================================================
echo.
echo Abriendo servidor local en: http://localhost:8080/index.html
echo.

:: Abre la pagina web en el navegador predeterminado
start "" "http://localhost:8080/index.html"

:: Inicia el servidor Python en el puerto 8080 si se ejecuta manualmente
python -m http.server 8080

pause
