# Instrucciones para Autenticar con Azure AI Foundry

Azure AI Foundry requiere autenticación mediante Azure Active Directory (Entra ID), no API Keys simples.

## Paso 1: Instalar Azure CLI

1. Descarga Azure CLI desde: https://learn.microsoft.com/en-us/cli/azure/install-azure-cli-windows
2. O ejecuta en PowerShell como administrador:
   ```powershell
   winget install Microsoft.AzureCLI
   ```

## Paso 2: Iniciar sesión en Azure

Abre una terminal y ejecuta:

```bash
az login
```

Esto abrirá tu navegador para que inicies sesión con tu cuenta de Azure (la misma que usas para el portal).

## Paso 3: Configurar la suscripción correcta

Si tienes múltiples suscripciones, configura la que tiene tu proyecto:

```bash
az account list
az account set --subscription "Azure for Students"
```

## Paso 4: Verificar acceso

```bash
az account show
```

Deberías ver tu información de cuenta.

## Paso 5: Instalar dependencias y ejecutar

```bash
npm install
npm run dev:all
```

## ¿Qué hace esto?

Cuando ejecutas el backend, el código usará `DefaultAzureCredential` de Azure Identity, que automáticamente:
1. Detecta que has iniciado sesión con `az login`
2. Obtiene un token de acceso válido
3. Lo usa para autenticarse con Azure AI Foundry

## Alternativa: Variables de entorno

Si prefieres no usar Azure CLI, puedes crear un Service Principal:

1. Ve a Azure Portal > Azure Active Directory > App Registrations
2. Crea una nueva aplicación
3. Genera un client secret
4. Agrega estas variables al `.env`:
   ```
   AZURE_TENANT_ID=tu-tenant-id
   AZURE_CLIENT_ID=tu-client-id
   AZURE_CLIENT_SECRET=tu-client-secret
   ```

---

**Para desarrollo local, lo más fácil es usar `az login`.**
