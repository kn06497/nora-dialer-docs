# API de agente (clic para llamar)

Tu CRM hace llamadas como un agente de Nora, sin que el agente abra Nora en otra pestaña. El CRM incrusta un teléfono pequeño y envía las órdenes por API.

Es para **marcación manual**: el agente queda en pausa y no recibe llamadas automáticas ni entrantes.

## Iniciar sesión y obtener el token

```bash
T=$(curl -s -X POST $NORA/api/v1/agent/login -H "X-Nora-Client: $KEY" -H 'Content-Type: application/json' \
      -d '{"user":"1001","pass":"…","campaign":"VENTAS"}' | jq -r .token)
```

El token identifica al agente, **dura 12 horas** y se envía en las demás peticiones como `Authorization: Bearer`. Se usa junto con la [clave del sistema](/api/overview#autenticacion).

Tras 10 intentos fallidos de un usuario, o 30 desde la misma IP, el acceso se bloquea 15 minutos.

## Operaciones

| Método y ruta | Qué hace |
| --- | --- |
| `POST /api/v1/agent/login` | Inicia sesión y entrega el token |
| `POST /api/v1/agent/embed` | Entrega una dirección nueva para el teléfono incrustado |
| `GET /api/v1/agent/status` | Estado del agente y de la llamada en curso |
| `POST /api/v1/agent/dial` | Marca un número |
| `POST /api/v1/agent/hangup` | Cuelga |
| `POST /api/v1/agent/disposition` | Registra el resultado y, si aplica, la devolución |
| `POST /api/v1/agent/logout` | Cierra la sesión |

## Marcar y registrar el resultado

```bash
AUTH=(-H "X-Nora-Client: $KEY" -H "Authorization: Bearer $T" -H 'Content-Type: application/json')

curl -s -X POST $NORA/api/v1/agent/dial "${AUTH[@]}" -d '{"phone_number":"0991234567","crm_ref":"CLI-42"}'
curl -s $NORA/api/v1/agent/status "${AUTH[@]}"
curl -s -X POST $NORA/api/v1/agent/hangup "${AUTH[@]}"
curl -s -X POST $NORA/api/v1/agent/disposition "${AUTH[@]}" -d '{"status":"SALE"}'
curl -s -X POST $NORA/api/v1/agent/logout "${AUTH[@]}"
```

- **`phone_number`:** de 7 a 18 dígitos. Se ignoran espacios, guiones, paréntesis y un `+` inicial.
- **`crm_ref`:** el número del cliente en tu CRM, hasta 20 caracteres.
- **`status`:** un [resultado de llamada](/settings/outcomes) de la campaña o del sistema.
- **Devolución:** envía un resultado de tipo devolución y `callback_at` con el formato `AAAA-MM-DD HH:MM:SS`.

Se admite como máximo una marcación cada 3 segundos por agente.

## El teléfono dentro del CRM

`login` y `embed` devuelven `embed_url`, válida durante 60 segundos:

```html
<iframe src="{embed_url}" allow="microphone; autoplay" style="width:280px;height:40px;border:0"></iframe>
```

- Déjalo **siempre visible**: si se oculta, el navegador lo frena y deja de recibir órdenes.
- Al recargar la página, la sesión se cierra. Pide una dirección nueva con `embed`.
- Si el agente ya tiene Nora abierto, `login` devuelve `session: existing` y no hace falta.

## Errores

| HTTP | Error | Qué hacer |
| --- | --- | --- |
| 401 | `invalid_client` | Revisa la clave |
| 401 | `invalid_token` | El token venció: inicia sesión otra vez |
| 401 | `invalid_credentials` | Usuario o contraseña incorrectos, o bloqueo temporal |
| 403 | `https_required`, `ip_not_allowed`, `manual_dial_not_allowed`, `campaign_not_allowed` | Revisa la configuración y los permisos |
| 404 | `campaign_not_found` | La campaña no existe o está inactiva |
| 409 | `agent_offline` | Abre el teléfono con `embed` |
| 409 | `agent_busy` | Hay una llamada o un resultado pendiente |
| 409 | `no_call`, `not_dispo_pending`, `session_active`, `session_other_campaign`, `campaign_mode_unsupported` | El estado del agente no permite la acción |
| 422 | `invalid_request`, `invalid_status`, `invalid_callback`, `status_not_callback` | Revisa los datos enviados |
| 429 | `too_many_requests` | Espera unos segundos |
