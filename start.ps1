# Script de inicio para MultiCall
# Inicia el backend (Python) y el frontend (React) en paralelo

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "      🚀 INICIANDO MULTICALL" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Verificar que estamos en el directorio correcto
if (-not (Test-Path "backend") -or -not (Test-Path "frontend")) {
    Write-Host "❌ Error: Ejecuta este script desde la raíz del proyecto multicall" -ForegroundColor Red
    Write-Host "   Ruta actual: $(Get-Location)" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Presiona cualquier tecla para salir..."
    $null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
    exit 1
}

# Verificar que Python está instalado
Write-Host "🔍 Verificando Python..." -ForegroundColor Yellow
try {
    $pythonVersion = python --version 2>&1
    Write-Host "   ✅ Python encontrado: $pythonVersion" -ForegroundColor Green
} catch {
    Write-Host "   ❌ Error: Python no está instalado" -ForegroundColor Red
    Write-Host "   Instala Python desde: https://www.python.org/downloads/" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Presiona cualquier tecla para salir..."
    $null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
    exit 1
}

# Verificar que Node.js está instalado
Write-Host "🔍 Verificando Node.js..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version 2>&1
    Write-Host "   ✅ Node.js encontrado: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "   ❌ Error: Node.js no está instalado" -ForegroundColor Red
    Write-Host "   Instala Node.js desde: https://nodejs.org/" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Presiona cualquier tecla para salir..."
    $null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
    exit 1
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "   📡 INICIANDO SERVICIOS" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Iniciar Backend
Write-Host "🐍 Iniciando Backend Python..." -ForegroundColor Magenta
Write-Host "   Puerto: 3001" -ForegroundColor Gray
Write-Host ""

$backendScript = @"
Write-Host '========================================' -ForegroundColor Magenta
Write-Host '       BACKEND - Azure AI Foundry' -ForegroundColor Magenta
Write-Host '========================================' -ForegroundColor Magenta
Write-Host ''
cd backend
python server/agent_server.py
Write-Host ''
Write-Host 'Backend detenido. Presiona cualquier tecla para cerrar...' -ForegroundColor Yellow
`$null = `$Host.UI.RawUI.ReadKey('NoEcho,IncludeKeyDown')
"@

Start-Process powershell -ArgumentList "-NoExit", "-Command", $backendScript

Write-Host "   ✅ Backend iniciado en nueva ventana" -ForegroundColor Green
Write-Host ""
Start-Sleep -Seconds 3

# Iniciar Frontend
Write-Host "⚛️  Iniciando Frontend React..." -ForegroundColor Cyan
Write-Host "   Puerto: 5173" -ForegroundColor Gray
Write-Host ""

$frontendScript = @"
Write-Host '========================================' -ForegroundColor Cyan
Write-Host '       FRONTEND - React + Vite' -ForegroundColor Cyan
Write-Host '========================================' -ForegroundColor Cyan
Write-Host ''
cd frontend
npm run dev
Write-Host ''
Write-Host 'Frontend detenido. Presiona cualquier tecla para cerrar...' -ForegroundColor Yellow
`$null = `$Host.UI.RawUI.ReadKey('NoEcho,IncludeKeyDown')
"@

Start-Process powershell -ArgumentList "-NoExit", "-Command", $frontendScript

Write-Host "   ✅ Frontend iniciado en nueva ventana" -ForegroundColor Green
Write-Host ""

Start-Sleep -Seconds 2

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "   ✅ MULTICALL INICIADO" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "📋 URLs de acceso:" -ForegroundColor Cyan
Write-Host ""
Write-Host "   🔙 Backend:  http://localhost:3001" -ForegroundColor White
Write-Host "   🌐 Frontend: http://localhost:5173" -ForegroundColor White
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "💡 Instrucciones:" -ForegroundColor Yellow
Write-Host "   1. Espera unos segundos a que ambos servicios inicien" -ForegroundColor Gray
Write-Host "   2. Abre tu navegador en http://localhost:5173" -ForegroundColor Gray
Write-Host "   3. Haz clic en el botón del chat (esquina inferior derecha)" -ForegroundColor Gray
Write-Host "   4. Selecciona Claudia o Leo para ver el avatar" -ForegroundColor Gray
Write-Host ""
Write-Host "🛑 Para detener:" -ForegroundColor Yellow
Write-Host "   - Presiona Ctrl+C en las ventanas del Backend y Frontend" -ForegroundColor Gray
Write-Host "   - O cierra las ventanas directamente" -ForegroundColor Gray
Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "Presiona cualquier tecla para cerrar esta ventana..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
