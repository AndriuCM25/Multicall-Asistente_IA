# 🚀 EJECUTAR MULTICALL - GUÍA RÁPIDA

## ✅ TODO ESTÁ LISTO

Los cambios implementados:
- ✅ Avatar grande y visual con animaciones
- ✅ Validación de roles corregida
- ✅ Error 400 solucionado
- ✅ Interfaz mejorada

---

## 📋 PASOS PARA EJECUTAR

### 1️⃣ Abrir Terminal 1 - Backend

```powershell
cd C:\Users\USER\Downloads\multicall\multicall\backend
python server/agent_server.py
```

**Deberías ver:**
```
🚀 Servidor Python backend iniciado
📡 Escuchando en http://localhost:3001
✅ Azure endpoint: https://recurso-codaini...
🔐 Usando DefaultAzureCredential
```

✅ **Deja esta terminal abierta**

---

### 2️⃣ Abrir Terminal 2 - Frontend

```powershell
cd C:\Users\USER\Downloads\multicall\multicall\frontend
npm run dev
```

**Deberías ver:**
```
  VITE v6.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: http://192.168.x.x:5173/
```

✅ **Deja esta terminal abierta**

---

### 3️⃣ Abrir Navegador

1. Abre tu navegador
2. Ve a: `http://localhost:5173`
3. Click en el botón flotante del chat (esquina inferior derecha)

---

## 🎯 QUÉ VER

### Al abrir el chat:
✅ Dos opciones: **Claudia (Ventas)** y **Leo (Soporte)**

### Al seleccionar Claudia:
✅ **AVATAR GRANDE** aparece:
- Círculo rojo con ícono de persona
- Nombre "Claudia"
- "Asesora de Ventas Claro"
- Estado "En línea"

### Al enviar un mensaje:
✅ Avatar se anima:
- ✨ Sparkles aparecen
- 🟢 Punto verde pulsa
- Estado: "Procesando..."

### Al recibir respuesta:
✅ Avatar vuelve a "En línea"
✅ Mensaje aparece abajo del avatar

---

## 🧪 PRUEBAS RÁPIDAS

### Prueba 1: Ver Avatar de Claudia
```
1. Abre chat
2. Click en "Claudia (Ventas)"
3. Observa el avatar grande
```

### Prueba 2: Ver Avatar de Leo
```
1. Click en flecha "< Regresar"
2. Click en "Leo (Soporte)"
3. Observa el avatar azul con robot
```

### Prueba 3: Validación de Roles
```
Mensaje a Claudia: "Mi internet no funciona"
✅ Respuesta esperada: "Disculpa, soy Claudia del área de ventas..."
```

### Prueba 4: Ocultar Avatar
```
1. Click en botón [×] (arriba a la derecha del avatar)
2. Avatar se oculta
3. Click en "Mostrar Avatar"
4. Avatar reaparece
```

---

## 🎨 CÓMO SE VE

### Interfaz Completa:
```
┌──────────────────────────────────┐
│ [< Regresar]  Claudia      [×][×]│ ← Header
├──────────────────────────────────┤
│    ┌─────────────────────┐       │
│    │   [< Volver]  [×]   │       │ ← Controles del avatar
│    │                     │       │
│    │   ╭───────────╮     │       │
│    │   │  ✨  👤  │     │       │ ← Avatar grande
│    │   │     🟢   │     │       │
│    │   ╰───────────╯     │       │
│    │                     │       │
│    │     Claudia         │       │
│    │ Asesora de Ventas   │       │
│    │   [🟢 En línea]     │       │
│    └─────────────────────┘       │
│                                  │
│  Usuario: Hola                   │ ← Mensajes
│  Claudia: ¡Hola! Soy Claudia... │
│                                  │
├──────────────────────────────────┤
│ [🎤] [Escribe tu consulta] [📤]  │ ← Input
└──────────────────────────────────┘
```

---

## ⚡ ATAJOS RÁPIDOS

### Desde la raíz del proyecto (multicall/):

**Windows PowerShell:**
```powershell
# Terminal 1
cd backend ; python server/agent_server.py

# Terminal 2 (nueva ventana)
cd frontend ; npm run dev
```

**Usando el script automático:**
```powershell
.\start.ps1
```

---

## 🐛 SOLUCIÓN DE PROBLEMAS

### Backend no inicia:
```powershell
cd backend
pip install -r requirements.txt
python server/agent_server.py
```

### Frontend no inicia:
```powershell
cd frontend
npm install
npm run dev
```

### Error "az login":
```powershell
az login
```
Luego reinicia el backend.

### Puerto 3001 ocupado:
```powershell
# Buscar proceso
netstat -ano | findstr :3001

# Matar proceso (reemplaza PID)
taskkill /PID <numero> /F
```

### Avatar no aparece:
1. Presiona F5 en el navegador
2. Verifica consola del navegador (F12)
3. Revisa que ambos servidores estén corriendo

---

## 📱 VERSIÓN MÓVIL

El chat también funciona en móvil:
- Abre `http://192.168.x.x:5173` desde tu teléfono
- (Usa la IP que muestra Vite)
- El avatar se adapta automáticamente

---

## 🎉 ¡LISTO!

**Ahora ejecuta los comandos de arriba y disfruta tu chatbot con avatar IA!**

Cualquier problema, revisa la sección de Solución de Problemas.
