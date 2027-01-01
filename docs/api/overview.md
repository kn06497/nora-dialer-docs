# API para integraciones

Tu CRM u otro sistema puede usar Nora sin acceder a su base de datos.

| API | Para qué sirve | Autenticación |
| --- | --- | --- |
| [Carga de clientes](/api/leads) | Llenar las listas de marcación | Token del sistema |
| [Grabaciones](/api/recordings) | Buscar grabaciones y descargar su audio | Token del sistema |
| [Enlaces de videollamada](/api/video-links) | Generar un enlace para que un cliente entre por video | Token del sistema |
| [Agente (clic para llamar)](/api/agent) | Marcar, colgar y registrar el resultado desde el CRM | Clave del sistema y token del agente |

Todas las peticiones van por **HTTPS** y usan JSON. En los ejemplos, `nora.example.com` es la dirección de tu Nora.

## Dar de alta un sistema

Lo hace el administrador en el servidor web de Nora, desde la carpeta de la aplicación:

```bash
bin/nora-engine agentapi client-create "CRM Ventas" https://crm.example.com            # cualquier IP
bin/nora-engine agentapi client-create "CRM Ventas" https://crm.example.com 203.0.113.7 # solo esa IP
bin/nora-engine agentapi client-list
bin/nora-engine agentapi client-leads <id> on      # permite cargar clientes; off lo quita
bin/nora-engine agentapi client-recordings <id> on # permite leer las grabaciones; off lo quita
bin/nora-engine agentapi client-video <id> on      # permite crear enlaces de videollamada; off lo quita
bin/nora-engine agentapi client-disable <id>       # revoca la clave y sus tokens
```

- **Clave:** se muestra una sola vez. Guárdala en el servidor del CRM, nunca en el navegador.
- **Dirección del CRM:** el origen HTTPS de las páginas que incrustan el teléfono del agente.
- **IP:** opcional. Limita desde dónde se puede usar la clave. También admite rangos como `203.0.113.0/24`.

## Autenticación

Las peticiones van con un **token**, en la cabecera `Authorization: Bearer`. Cada API tiene el suyo:

| API | Cómo se pide el token | Cuánto dura |
| --- | --- | --- |
| Carga de clientes | [Con la clave del sistema](#obtener-el-token) | 1 hora |
| Grabaciones | [Con la clave del sistema](#obtener-el-token) | 1 hora |
| Enlaces de videollamada | [Con la clave del sistema](#obtener-el-token) | 1 hora |
| Agente | [`login`](/api/agent#iniciar-sesion-y-obtener-el-token), con la clave del sistema y el usuario del agente | 12 horas |

## Obtener el token

```bash
NORA=https://nora.example.com
KEY=…     # la clave del sistema
curl -s -X POST $NORA/api/v1/token -H "X-Nora-Client: $KEY"
```

Respuesta:

```json
{ "token": "…", "token_type": "Bearer", "expires_in": 3600 }
```

La clave solo se envía para pedir el token. Guarda el token y reutilízalo hasta que venza; si una petición responde `401 invalid_token`, pide otro.

| HTTP | Error | Qué hacer |
| --- | --- | --- |
| 401 | `invalid_client` | Revisa la clave |
| 403 | `ip_not_allowed`, `https_required` | Revisa la IP autorizada y usa HTTPS |

## Auditoría

Cada acción queda registrada con el sistema, el resultado y la IP, sin guardar claves ni contraseñas.
