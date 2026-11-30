# 🚀 GUÍA DE DESPLIEGUE A PRODUCCIÓN - MULTICALL

## 📋 Opciones de Despliegue

### Opción 1: Azure (Recomendado) ⭐
La mejor opción ya que usas Azure AI Foundry.

### Opción 2: Vercel + Railway
Para despliegue rápido y gratuito.

### Opción 3: VPS/Servidor Propio
Para control total.

---

## 🔵 OPCIÓN 1: AZURE (RECOMENDADO)

### ✅ Ventajas
- ✅ Integración directa con Azure AI Foundry
- ✅ Escalabilidad automática
- ✅ Seguridad enterprise
- ✅ No necesitas cambiar autenticación

### 📦 Servicios Necesarios

#### Backend: Azure App Service (Python)
#### Frontend: Azure Static Web Apps
#### Base de datos (opcional): Azure Cosmos DB / PostgreSQL

---

## 🚀 PASO A PASO - AZURE

### 1️⃣ Preparar el Proyecto

#### A. Backend - Crear archivo de configuración

Crea `backend/startup.txt`:
```txt
python -m pip install --upgrade pip
pip install -r requirements.txt
gunicorn --bind=0.0.0.0 --timeout 600 --chdir server agent_server:app
```

Crea `backend/requirements-prod.txt`:
```txt
flask==3.1.0
flask-cors==5.0.0
azure-ai-projects==1.0.0b7
azure-identity==1.21.0
gunicorn==23.0.0
python-dotenv==1.0.1
httpx==0.28.1
```

#### B. Frontend - Crear build script

Ya tienes `npm run build` configurado ✅

---

### 2️⃣ Desplegar Backend en Azure App Service

#### Desde Azure Portal:

**Paso 1: Crear App Service**
```
1. Ve a portal.azure.com
2. Click "Create a resource"
3. Busca "Web App"
4. Click "Create"
```

**Paso 2: Configuración**
```
Basics:
- Subscription: Tu suscripción de estudiante
- Resource Group: Crear nuevo o usar existente
- Name: multicall-backend
- Publish: Code
- Runtime stack: Python 3.13
- Region: East US (o más cercano)
- Pricing Plan: B1 (Basic) o F1 (Free)

Click "Review + Create" → "Create"
```

**Paso 3: Configurar Variables de Entorno**
```
1. Ve a tu App Service creado
2. Settings → Configuration
3. Click "New application setting"
4. Agrega cada variable:

AZURE_PROJECT_ENDPOINT=https://recurso-codaini.services.ai.azure.com/api/projects/prueba-foundry-codaini
AZURE_VENTAS_AGENT_NAME=agente-ventas-multicall
AZURE_SOPORTE_AGENT_NAME=agente-soporte-multicall
SERVER_PORT=8000
FRONTEND_URL=https://<tu-frontend>.azurestaticapps.net
SCM_DO_BUILD_DURING_DEPLOYMENT=true

5. Click "Save"
```

**Paso 4: Configurar Autenticación de Azure**
```
1. Ve a Settings → Identity
2. System assigned → Status: On
3. Click "Save"
4. Copia el "Object ID"

5. Ve a Azure AI Foundry project
6. Access Control (IAM) → Add role assignment
7. Role: "Cognitive Services User" o "Contributor"
8. Assign access to: Managed identity
9. Select: Tu App Service
10. Review + assign
```

**Paso 5: Desplegar Código**

**Opción A: Desde VS Code (Recomendado)**
```
1. Instala extensión "Azure App Service"
2. Click derecho en carpeta backend/
3. "Deploy to Web App"
4. Selecciona tu App Service
5. Espera el despliegue
```

**Opción B: Desde Azure CLI**
```powershell
# Instalar Azure CLI si no lo tienes
# winget install -e --id Microsoft.AzureCLI

# Login
az login

# Navegar a backend
cd backend

# Crear archivo .deployment en backend/
echo "[config]
command = startup.txt" > .deployment

# Desplegar
az webapp up --name multicall-backend --runtime "PYTHON:3.13" --sku B1
```

**Paso 6: Verificar Backend**
```
Abre: https://multicall-backend.azurewebsites.net/health
Deberías ver: {"status": "ok", ...}
```

---

### 3️⃣ Desplegar Frontend en Azure Static Web Apps

**Paso 1: Crear Static Web App**
```
1. Ve a portal.azure.com
2. Click "Create a resource"
3. Busca "Static Web App"
4. Click "Create"
```

**Paso 2: Configuración**
```
Basics:
- Subscription: Tu suscripción
- Resource Group: El mismo del backend
- Name: multicall-frontend
- Plan type: Free
- Region: East US 2 (o automático)

Deployment:
- Source: GitHub (o Other para despliegue manual)
- Si eliges GitHub: conecta tu repositorio

Build Details:
- Build Presets: React
- App location: /frontend
- Output location: dist

Click "Review + Create" → "Create"
```

**Paso 3: Configurar Variables de Entorno**
```
1. Ve a tu Static Web App
2. Settings → Environment variables
3. Click "Add"
4. Agrega:

VITE_BACKEND_URL=https://multicall-backend.azurewebsites.net
VITE_AZURE_VENTAS_AGENT_ID=agente-ventas-multicall
VITE_AZURE_SOPORTE_AGENT_ID=agente-soporte-multicall
VITE_AI_ENABLED=true

5. Click "Save"
```

**Paso 4: Desplegar Frontend**

**Opción A: Desde GitHub**
```
Ya está configurado en el paso 2 ✅
Cada push a main despliega automáticamente
```

**Opción B: Despliegue Manual**
```powershell
# Instalar SWA CLI
npm install -g @azure/static-web-apps-cli

# En la carpeta frontend/
cd frontend

# Build
npm run build

# Login a Azure
az login

# Desplegar
swa deploy ./dist --app-name multicall-frontend --env production
```

**Paso 5: Verificar Frontend**
```
Abre: https://multicall-frontend.azurestaticapps.net
✅ Deberías ver tu sitio funcionando
```

---

### 4️⃣ Configurar CORS en Backend

Actualiza `backend/server/agent_server.py`:

```python
# Cambiar esta línea
CORS(app, resources={
    r"/api/*": {
        "origins": [
            "http://localhost:5173",
            "https://multicall-frontend.azurestaticapps.net",  # ← Agregar
            os.getenv("FRONTEND_URL", "")
        ]
    }
})
```

Redespliega el backend.

---

## 🎯 OPCIÓN 2: VERCEL (Frontend) + RAILWAY (Backend)

### Frontend en Vercel

**Paso 1: Preparar frontend**
```powershell
cd frontend

# Crear vercel.json
```

Crea `frontend/vercel.json`:
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "devCommand": "npm run dev",
  "installCommand": "npm install",
  "framework": "vite",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

**Paso 2: Desplegar**
```
1. Ve a vercel.com
2. Importa tu proyecto de GitHub
3. Configura:
   - Framework Preset: Vite
   - Root Directory: frontend
   - Build Command: npm run build
   - Output Directory: dist

4. Environment Variables:
   VITE_BACKEND_URL=https://tu-backend.up.railway.app
   VITE_AZURE_VENTAS_AGENT_ID=agente-ventas-multicall
   VITE_AZURE_SOPORTE_AGENT_ID=agente-soporte-multicall
   VITE_AI_ENABLED=true

5. Click "Deploy"
```

---

### Backend en Railway

**Paso 1: Preparar backend**

Crea `backend/Procfile`:
```
web: gunicorn --bind 0.0.0.0:$PORT --chdir server agent_server:app
```

Crea `backend/runtime.txt`:
```
python-3.13.1
```

**Paso 2: Desplegar**
```
1. Ve a railway.app
2. Click "New Project" → "Deploy from GitHub"
3. Selecciona tu repositorio
4. Root Directory: backend
5. Add variables:
   
   AZURE_PROJECT_ENDPOINT=https://recurso-codaini...
   AZURE_VENTAS_AGENT_NAME=agente-ventas-multicall
   AZURE_SOPORTE_AGENT_NAME=agente-soporte-multicall
   FRONTEND_URL=https://tu-app.vercel.app
   PORT=8000

6. Click "Deploy"
```

**⚠️ PROBLEMA**: Railway no soporta Azure Identity fácilmente.
**Solución**: Usar Service Principal en lugar de DefaultAzureCredential.

---

## 🔧 OPCIÓN 3: VPS (DigitalOcean, Linode, AWS EC2)

### Requisitos
- Ubuntu 22.04 LTS
- 2GB RAM mínimo
- Dominio propio (opcional)

### Pasos

**1. Conectar al servidor**
```bash
ssh root@tu-servidor-ip
```

**2. Instalar dependencias**
```bash
# Actualizar sistema
apt update && apt upgrade -y

# Instalar Python
apt install python3.13 python3-pip -y

# Instalar Node.js
curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
apt install nodejs -y

# Instalar Nginx
apt install nginx -y

# Instalar PM2
npm install -g pm2
```

**3. Clonar proyecto**
```bash
cd /var/www
git clone <tu-repo> multicall
cd multicall
```

**4. Configurar Backend**
```bash
cd backend

# Instalar dependencias
pip3 install -r requirements.txt

# Crear archivo .env con tus variables
nano .env

# Iniciar con PM2
pm2 start "gunicorn --bind 127.0.0.1:3001 --chdir server agent_server:app" --name multicall-backend
pm2 save
pm2 startup
```

**5. Configurar Frontend**
```bash
cd ../frontend

# Instalar dependencias
npm install

# Crear .env.production
nano .env.production
# Agregar:
# VITE_BACKEND_URL=https://tu-dominio.com/api

# Build
npm run build

# Los archivos están en dist/
```

**6. Configurar Nginx**
```bash
nano /etc/nginx/sites-available/multicall
```

Contenido:
```nginx
server {
    listen 80;
    server_name tu-dominio.com;

    # Frontend
    root /var/www/multicall/frontend/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Backend API
    location /api {
        proxy_pass http://127.0.0.1:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
# Activar sitio
ln -s /etc/nginx/sites-available/multicall /etc/nginx/sites-enabled/
nginx -t
systemctl restart nginx
```

**7. SSL con Let's Encrypt**
```bash
apt install certbot python3-certbot-nginx -y
certbot --nginx -d tu-dominio.com
```

---

## 📊 COMPARACIÓN DE OPCIONES

| Característica | Azure | Vercel+Railway | VPS |
|----------------|-------|----------------|-----|
| **Costo** | ~$15-50/mes | ~$5-20/mes | ~$5-10/mes |
| **Facilidad** | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ |
| **Escalabilidad** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐ |
| **Mantenimiento** | Bajo | Bajo | Alto |
| **Azure AI** | ✅ Nativo | ⚠️ Requiere config | ⚠️ Requiere config |
| **SSL** | ✅ Incluido | ✅ Incluido | Manual |

---

## 🎯 RECOMENDACIÓN FINAL

**Para tu caso específico:**

### ✅ USAR AZURE (Opción 1)
Porque:
- Ya usas Azure AI Foundry
- Autenticación simplificada
- Créditos de estudiante
- Mejor integración

### Costos con créditos de estudiante:
- App Service B1: ~$13/mes → **GRATIS** (créditos)
- Static Web App Free: **$0/mes**
- **Total: $0/mes** (con créditos de Azure for Students)

---

## 🚀 INICIO RÁPIDO - AZURE

```powershell
# 1. Instalar Azure CLI
winget install Microsoft.AzureCLI

# 2. Login
az login

# 3. Desplegar Backend
cd backend
az webapp up --name multicall-backend --runtime "PYTHON:3.13" --sku F1

# 4. Configurar variables (Azure Portal)
# Settings → Configuration → New application setting

# 5. Desplegar Frontend
cd ../frontend
npm install -g @azure/static-web-apps-cli
npm run build
az staticwebapp create --name multicall-frontend --resource-group <tu-grupo>
swa deploy ./dist --app-name multicall-frontend --env production
```

---

## 📞 SOPORTE

¿Necesitas ayuda con alguna opción específica?
- Opción 1 (Azure): Puedo ayudarte paso a paso
- Opción 2 (Vercel): Configuración de Service Principal
- Opción 3 (VPS): Scripts de automatización

**¡Dime qué opción prefieres y te ayudo a configurarla! 🚀**
