# API de carga de clientes

Permite que tu CRM llene las [listas de marcación](/customers/lists). Usa el [token del sistema](/api/overview#obtener-el-token) y necesita que el administrador le dé permiso de carga.

## Operaciones

| Método y ruta | Envía | Devuelve |
| --- | --- | --- |
| `GET /api/v1/leads/campaigns` | Nada | Las campañas activas: `campaign_id` y `campaign_name` |
| `GET /api/v1/leads/lists?campaign_id=X` | Nada | Las listas activas de esa campaña: `list_id` y `list_name` |
| `POST /api/v1/leads/load` | Los clientes | Cuántos se guardaron, los repetidos y los errores |

## Cargar clientes

```bash
TOKEN=$(curl -s -X POST $NORA/api/v1/token -H "X-Nora-Client: $KEY" | jq -r .token)

curl -s -X POST $NORA/api/v1/leads/load -H "Authorization: Bearer $TOKEN" -H 'Content-Type: application/json' \
  -d '{
        "campaign_id": "VENTAS",
        "list_id": 101,
        "source_id": "CRM_BASE_5",
        "leads": [
          { "crm_id": 7, "phone": "0991234567", "name": "Ana Pérez" },
          { "crm_id": 8, "phone": "0987654321", "name": "Luis Mora" }
        ]
      }'
```

Respuesta:

```json
{ "inserted": 2, "duplicates": [], "errors": [] }
```

| Campo | Obligatorio | Detalle |
| --- | --- | --- |
| `campaign_id` | Sí | Campaña de la lista |
| `list_id` | Sí | Lista donde se guardan |
| `source_id` | No | Origen de la carga, para los reportes. Si falta, `CRM` |
| `crm_id` | Sí | Número del cliente en tu CRM: hasta 20 letras, números, `-`, `_` o `.` |
| `phone` | Sí | Se guardan solo los dígitos, 18 como máximo |
| `name` | No | Nombre del cliente |

## Cargas grandes

Cada petición admite **hasta 10 000 clientes** y 4 MB. Para cargar más, envía varias peticiones, una detrás de otra. No hay límite para el total.

Cada petición se guarda **completa o nada**. Si no recibes la respuesta, envíala otra vez: lo ya guardado vuelve como repetido.

## Repetidos

No se guarda un cliente que ya está en la lista, o que se repite en la misma petición:

- por su `crm_id`;
- o por los últimos 10 dígitos del teléfono, si tiene 7 o más.

Los repetidos vuelven en `duplicates`, con el `crm_id` que enviaste y el `lead_id` que ya existe en Nora.

## Campos propios de la lista

Si la lista tiene un [formulario propio](/campaigns/forms), se llena la primera columna que exista de cada grupo:

| Dato | Nombres de columna |
| --- | --- |
| Número del CRM | `id`, `crm_id`, `lead_crm_id`, `lead_id_crm` |
| Nombre | `nombre`, `nombres`, `first_name` |
| Teléfono | `celular`, `telefono`, `phone_number` |

## Errores

Un cliente con errores aparece en `errors` y los demás se guardan:

| Error | Causa |
| --- | --- |
| `invalid_crm_id` | Falta o tiene caracteres no permitidos |
| `repeated_crm_id` | El mismo `crm_id` dos veces en la petición |
| `missing_phone` | Falta el teléfono |
| `invalid_phone` | El teléfono no tiene dígitos o es demasiado largo |

Si falla la petición entera, no se guarda nada:

| HTTP | Error | Qué hacer |
| --- | --- | --- |
| 401 | `invalid_token` | El token falta o venció: [pide otro](/api/overview#obtener-el-token) |
| 403 | `leads_not_allowed` | Pide el permiso de carga |
| 403 | `ip_not_allowed`, `https_required` | Revisa la IP autorizada y usa HTTPS |
| 404 | `list_not_found` | La lista no existe, está inactiva o es de otra campaña |
| 409 | `list_busy` | Hay otra carga en esa lista: reintenta |
| 422 | `invalid_request` | Revisa el formato y el tamaño |
| 500 | `internal_error` | Reintenta; no se guardó nada |
