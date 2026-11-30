# 🚀 Setup de Vercel - Paso a Paso

## 📋 Paso 1: Crear Service Principal de Azure

Abre PowerShell y ejecuta:

```powershell
# 1. Login a Azure
az login

# 2. Crear Service Principal
az ad sp create-for-rbac --name "multicall-vercel-sp" --role "Cognitive Services User" --scopes /subscriptions/$(az account show --query id -o tsv)
```

**Guarda la salida**, te dará algo como:
```json
{
  "appId": "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
  "displayName": "multicall-vercel-sp",
  "password": "xxxxxxxxxxxxxxxxxxxxxxxxxx",
  "tenant": "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
}
```

## 📋 Paso 2: Dar permisos al Service Principal

```powershell
# Obtener el ID de tu recurso de Azure AI
$RESOURCE_ID = "recurso-codaini"

# Dar permisos
az role assignment create --assignee <appId-del-paso-anterior> --role "Cognitive Services User" --scope /subscriptions/$(az account show --query id -o tsv)/resourceGroups/<tu-resource-group>/providers/Microsoft.CognitiveServices/accounts/$RESOURCE_ID
```

## 📋 Paso 3: Preparar variables para Vercel

Tendrás estas variables:
- `AZURE_CLIENT_ID` = appId
- `AZURE_CLIENT_SECRET` = password
- `AZURE_TENANT_ID` = tenant
- `AZURE_PROJECT_ENDPOINT` = (el que ya tienes)
- `AZURE_VENTAS_AGENT_NAME` = agente-ventas-multicall
- `AZURE_SOPORTE_AGENT_NAME` = agente-soporte-multicall

## ✅ Listo para desplegar
