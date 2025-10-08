@echo off
echo ========================================
echo    INICIANDO SISTEMA ESCOLAR
echo ========================================
echo.

echo Iniciando API Gateway...
start "API Gateway" cmd /k "cd services\api-gateway && npm start"

echo Esperando 2 segundos...
timeout /t 2 /nobreak >nul

echo Iniciando Servicio de Inscripciones...
start "Servicio Inscripciones" cmd /k "cd services\servicio-inscripciones && npm start"

echo Esperando 2 segundos...
timeout /t 2 /nobreak >nul

echo Iniciando Servicio de Pagos...
start "Servicio Pagos" cmd /k "cd services\servicio-pagos && npm start"

echo Esperando 3 segundos...
timeout /t 3 /nobreak >nul

echo Iniciando Frontend...
start "Frontend React" cmd /k "cd frontend && npm run dev"

echo.
echo ========================================
echo    TODOS LOS SERVICIOS INICIADOS
echo ========================================
echo.
echo El frontend estará disponible en: http://localhost:5173
echo API Gateway estará en: http://localhost:3000
echo.
echo Presiona cualquier tecla para cerrar esta ventana...
pause >nul
