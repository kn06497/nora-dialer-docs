# Enlaces de videollamada

Tu sistema le pide a Nora un enlace para un cliente y se lo envía por donde quiera: su propio WhatsApp, correo, SMS o un bot. El cliente lo abre en su celular o computador, **sin instalar nada**, y entra a la cola de [Videoasistencia](/inbound/video).

![El cliente abre el enlace, espera y habla con el asesor](/img/es/video-enlace-celular.webp)

_Las personas de las capturas son ilustraciones._

::: tip ¿Solo quieres crear uno a mano?
No hace falta programar: hazlo [desde la consola del agente o el panel](/inbound/video#crear-un-enlace-para-un-cliente).
:::

## Cómo funciona

1. Tu sistema pide el enlace con los datos del cliente.
2. Nora devuelve una dirección y tu sistema se la envía.
3. El cliente la abre, acepta la grabación y pulsa **Iniciar videollamada**.
4. El agente recibe la llamada con los datos que enviaste y, si diste su teléfono, con la ficha del cliente.
5. Al terminar, Nora puede [avisar a tu sistema](#recibir-un-aviso-al-terminar).

## Antes de empezar

1. El módulo de video debe estar [instalado](/inbound/video#que-hace-falta) y la campaña [habilitada](/inbound/video#_1-habilitar-la-campana).
2. La página del cliente debe poder abrirse **desde Internet**. Si tu Nora solo se ve en la red interna, quien la instala debe darle una dirección pública.
3. El administrador [da de alta tu sistema](/api/overview#dar-de-alta-un-sistema) y le permite crear enlaces:

```bash
bin/nora-engine agentapi client-video <id> on      # off lo quita
```

## Operaciones

Usan el [token del sistema](/api/overview#obtener-el-token).

| Método y ruta | Qué hace |
| --- | --- |
| `POST /api/v1/video/links` | Crea un enlace |
| `GET /api/v1/video/links/<id>` | Dice cómo va |
| `DELETE /api/v1/video/links/<id>` | Lo anula y corta la llamada si está en curso |

## Crear un enlace

```bash
TOKEN=$(curl -s -X POST $NORA/api/v1/token -H "X-Nora-Client: $KEY" | jq -r .token)

curl -s -X POST "$NORA/api/v1/video/links" \
  -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  -d '{"campaign":"VIDEO","name":"María Torres","phone":"0987654321",
       "document":"0912345678","reason":"Crédito de consumo",
       "reference":"SOL-2048","expires_in":1800}'
```

Respuesta, con código `201`:

```json
{
  "id": "4f1c…",
  "state": "PENDING",
  "campaign": "VIDEO",
  "reference": "SOL-2048",
  "created_at": "2027-01-04T15:00:00Z",
  "expires_at": "2027-01-04T15:30:00Z",
  "opened_at": null,
  "attention": null,
  "url": "https://nora.example.com/videoasistencia/#9b7e…"
}
```

Envía `url` al cliente y guarda `id` para consultarlo después.

::: danger La dirección se entrega una sola vez
Nora no la guarda. Quien la tenga puede usarla: envíala solo a ese cliente.
:::

| Dato | Obligatorio | Detalle |
| --- | --- | --- |
| `campaign` | Sí | Campaña con video habilitado |
| `expires_in` | No | Segundos que sirve. Si falta, 3600 (una hora). De 60 a 2592000 (30 días) |
| `name`, `document`, `reason` | No | Nombre, documento y motivo. El agente los ve junto al video |
| `phone` | No | Teléfono. Con él, la llamada llega con la ficha del cliente: la que ya tenga en la campaña o una nueva |
| `reference` | No | Tu propio número de caso. Vuelve en cada respuesta |
| `data` | No | Otros datos para el agente: `{"Plan":"Oro"}` |

## Un solo uso

El enlace **se gasta cuando un agente atendió y la llamada terminó bien**. Si no había agentes, el cliente se fue antes o se cortó la conexión, puede volver a entrar con el mismo enlace hasta que venza.

Si recarga la página durante la llamada, puede volver a ella.

## Saber cómo va

| `state` | Qué significa |
| --- | --- |
| `PENDING` | El cliente aún no lo abre |
| `OPENED` | Lo abrió, pero no está en una llamada |
| `WAITING` | Espera a un agente |
| `INCALL` | Habla con un agente |
| `ENDED` | Ya se atendió |
| `EXPIRED` | Venció |
| `CANCELLED` | Lo anulaste |

`attention` trae la última llamada hecha con el enlace, o `null` si no ha llamado:

| Dato | Qué es |
| --- | --- |
| `result` | `ATTENDED` (atendida), `NO_AGENTS` (sin agentes), `AFTER_HOURS` (fuera de horario), `QUEUE_TIMEOUT` (esperó demasiado), `ABANDONED` (se fue) o `FAILED` (falló). `null` mientras dura |
| `agent` | Usuario del agente |
| `started_at`, `attended_at`, `ended_at` | Cuándo llamó, cuándo lo atendieron y cuándo terminó |
| `seconds` | Duración |
| `recorded` | Si quedó grabada |

Todas las horas están en **UTC**.

## Recibir un aviso al terminar

Así tu sistema no tiene que preguntar. El administrador indica a dónde avisar:

```bash
bin/nora-engine agentapi client-video-notify <id> https://crm.example.com/nora   # off lo quita
```

El comando muestra una **clave de firma**. Guárdala en tu servidor.

Al terminar cada videollamada, Nora envía un `POST` con `{"event":"video.ended","link":{…}}`, donde `link` tiene los mismos datos de la consulta. Trae dos cabeceras:

| Cabecera | Contenido |
| --- | --- |
| `X-Nora-Timestamp` | Momento del envío, en segundos desde 1970 |
| `X-Nora-Signature` | `sha256=` y la firma HMAC-SHA256 de `<timestamp>.<cuerpo>` con tu clave |

**Comprueba la firma** antes de usar los datos y responde enseguida con un código 2xx. Si no, Nora lo intenta de nuevo a los 1, 5, 15, 60 y 180 minutos.

## Ejemplos listos

El [plugin](/api/video-widget#descargar-el-plugin) trae en su carpeta `enlaces`:

| Archivo | Qué hace |
| --- | --- |
| `crear-enlace.mjs`, `crear-enlace.php` | Piden un enlace desde Node o PHP |
| `recibir-aviso.mjs` | Recibe el aviso y comprueba la firma |

## Si algo falla

| HTTP | Error | Qué hacer |
| --- | --- | --- |
| 401 | `invalid_token` | Pide otro token |
| 403 | `video_not_allowed` | Falta el permiso `client-video` |
| 403 | `ip_not_allowed`, `https_required` | Revisa la IP autorizada y usa HTTPS |
| 404 | `link_not_found` | No existe o lo creó otro sistema |
| 409 | `campaign_not_available` | La campaña no tiene video habilitado |
| 422 | `invalid_request` | Revisa el dato que indica `message` |
| 503 | `video_not_installed`, `video_unavailable` | El módulo no está instalado o está detenido |
