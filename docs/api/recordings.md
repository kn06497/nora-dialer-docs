# API de grabaciones

Permite que otro sistema, por ejemplo una herramienta de transcripción, busque las [grabaciones](/supervisor/recordings) y descargue su audio. Usa el [token del sistema](/api/overview#obtener-el-token) y necesita que el administrador le dé permiso de lectura:

```bash
bin/nora-engine agentapi client-recordings <id> on      # off lo quita
```

::: warning Datos personales
El sistema con este permiso lee las grabaciones de **todas** las campañas. Dale su propia clave, limítala a su IP y desactívala cuando ya no la use.
:::

## Operaciones

| Método y ruta | Devuelve |
| --- | --- |
| `GET /api/v1/recordings` | Las grabaciones entre dos fechas, con los datos de su llamada |
| `GET /api/v1/recordings/<recording_id>/audio` | El archivo de audio |

## Buscar grabaciones

```bash
TOKEN=$(curl -s -X POST $NORA/api/v1/token -H "X-Nora-Client: $KEY" | jq -r .token)

curl -s "$NORA/api/v1/recordings?from=2026-12-23&to=2026-12-23&min_seconds=30&limit=1" \
  -H "Authorization: Bearer $TOKEN"
```

Respuesta:

```json
{
  "recordings": [
    {
      "recording_id": 1700123,
      "uniqueid": "1798035900.4821",
      "start_time": "2026-12-23 08:25:05",
      "seconds": 184,
      "user": "1025",
      "agent": "Ana Pérez",
      "lead_id": 845210,
      "crm_id": "77812",
      "phone": "0991234567",
      "campaign_id": "VENTAS",
      "status": "SALE",
      "direction": "outbound",
      "stereo": true,
      "format": "mp3",
      "audio": "/api/v1/recordings/1700123/audio"
    }
  ],
  "next": "2026-12-23T08:25:05_1700123"
}
```

| Filtro | Obligatorio | Detalle |
| --- | --- | --- |
| `from` | Sí | `AAAA-MM-DD` o `AAAA-MM-DDTHH:MM:SS`, en la hora del servidor |
| `to` | No | Igual que `from`; un día solo cuenta entero. Si falta, ahora. Como máximo 31 días después de `from` |
| `campaign_id` | No | Campaña, o cola si la llamada fue entrante |
| `direction` | No | `outbound` (saliente) o `inbound` (entrante) |
| `user` | No | Usuario del agente |
| `lead_id` | No | Número del cliente en Nora |
| `phone` | No | Teléfono, tal como está en la ficha del cliente |
| `min_seconds` | No | Duración mínima |
| `limit` | No | Grabaciones por página: 100 si falta, 500 como máximo |
| `after` | No | El `next` de la página anterior |

## Datos de cada grabación

| Campo | Qué es |
| --- | --- |
| `recording_id` | Número de la grabación |
| `uniqueid` | Identificador único de la llamada. Se repite si la llamada tiene varias grabaciones; vacío si no hay una llamada registrada |
| `start_time`, `seconds` | Cuándo empezó y cuánto dura |
| `user`, `agent` | Usuario y nombre del agente |
| `lead_id`, `crm_id` | Número del cliente en Nora y en tu CRM |
| `phone` | Teléfono de la llamada |
| `campaign_id` | Campaña, o cola si fue entrante |
| `status` | Código del resultado de la llamada |
| `direction` | `outbound` o `inbound` |
| `stereo` | `true` si el agente y el cliente están en canales distintos |
| `format` | `mp3` o `wav` |
| `audio` | Ruta para descargarla |

Si una llamada se grabó en estéreo y en mono, solo aparece la grabación en estéreo.

## Páginas

Si `next` tiene un valor, hay más grabaciones: repite la petición con `after=<next>` hasta que sea `null`.

Con `campaign_id` o `direction`, una página puede venir con pocas grabaciones o ninguna. Continúa mientras haya `next`.

## Descargar el audio

```bash
curl -s -o 1700123.mp3 $NORA/api/v1/recordings/1700123/audio -H "Authorization: Bearer $TOKEN"
```

La respuesta es el archivo, no un JSON. Haz como máximo 4 descargas a la vez y guarda cada audio para no pedirlo de nuevo.

## Leer de forma continua

Una grabación aparece cuando termina de procesarse, unos minutos después de la llamada. Para no perder ninguna, pide hasta hace 15 minutos y empieza la siguiente búsqueda donde terminó la anterior.

Las llamadas archivadas no se incluyen.

## Errores

| HTTP | Error | Qué hacer |
| --- | --- | --- |
| 401 | `invalid_token` | El token falta o venció: [pide otro](/api/overview#obtener-el-token) |
| 403 | `recordings_not_allowed` | Pide el permiso de lectura |
| 403 | `ip_not_allowed`, `https_required` | Revisa la IP autorizada y usa HTTPS |
| 404 | `recording_not_found` | No existe o su audio ya se borró |
| 503 | `storage_unavailable` | El audio está en un almacenamiento que ahora no responde. Vuelve a pedirlo más tarde |
| 422 | `invalid_request` | Revisa las fechas y los filtros: `message` dice cuál |
| 500 | `internal_error` | Reintenta |
