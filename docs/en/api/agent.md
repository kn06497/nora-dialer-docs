# Agent API (click to call)

Your CRM places calls as a Nora agent, without the agent opening Nora in another tab. The CRM embeds a small phone and sends the commands through the API.

It is for **manual dialing**: the agent stays paused and receives no automatic or inbound calls.

## Signing in and getting the token

```bash
T=$(curl -s -X POST $NORA/api/v1/agent/login -H "X-Nora-Client: $KEY" -H 'Content-Type: application/json' \
      -d '{"user":"1001","pass":"…","campaign":"SALES"}' | jq -r .token)
```

The token identifies the agent, **lasts 12 hours** and is sent on the other requests as `Authorization: Bearer`. It is used together with the [system key](/en/api/overview#authentication).

After 10 failed attempts for a user, or 30 from the same IP, access is blocked for 15 minutes.

## Operations

| Method and path | What it does |
| --- | --- |
| `POST /api/v1/agent/login` | Signs in and returns the token |
| `POST /api/v1/agent/embed` | Returns a new address for the embedded phone |
| `GET /api/v1/agent/status` | State of the agent and of the current call |
| `POST /api/v1/agent/dial` | Dials a number |
| `POST /api/v1/agent/hangup` | Hangs up |
| `POST /api/v1/agent/disposition` | Records the outcome and, when it applies, the callback |
| `POST /api/v1/agent/logout` | Signs out |

## Dialing and recording the outcome

```bash
AUTH=(-H "X-Nora-Client: $KEY" -H "Authorization: Bearer $T" -H 'Content-Type: application/json')

curl -s -X POST $NORA/api/v1/agent/dial "${AUTH[@]}" -d '{"phone_number":"0991234567","crm_ref":"CLI-42"}'
curl -s $NORA/api/v1/agent/status "${AUTH[@]}"
curl -s -X POST $NORA/api/v1/agent/hangup "${AUTH[@]}"
curl -s -X POST $NORA/api/v1/agent/disposition "${AUTH[@]}" -d '{"status":"SALE"}'
curl -s -X POST $NORA/api/v1/agent/logout "${AUTH[@]}"
```

- **`phone_number`:** 7 to 18 digits. Spaces, hyphens, parentheses and a leading `+` are ignored.
- **`crm_ref`:** the customer number in your CRM, up to 20 characters.
- **`status`:** a [call outcome](/en/settings/outcomes) of the campaign or of the system.
- **Callback:** send a callback outcome and `callback_at` as `YYYY-MM-DD HH:MM:SS`.

At most one dial every 3 seconds per agent.

## The phone inside the CRM

`login` and `embed` return `embed_url`, valid for 60 seconds:

```html
<iframe src="{embed_url}" allow="microphone; autoplay" style="width:280px;height:40px;border:0"></iframe>
```

- Keep it **visible at all times**: when hidden, the browser slows it down and it stops receiving commands.
- Reloading the page ends the session. Ask for a new address with `embed`.
- If the agent already has Nora open, `login` returns `session: existing` and no frame is needed.

## Errors

| HTTP | Error | What to do |
| --- | --- | --- |
| 401 | `invalid_client` | Check the key |
| 401 | `invalid_token` | The token expired: sign in again |
| 401 | `invalid_credentials` | Wrong user or password, or temporary block |
| 403 | `https_required`, `ip_not_allowed`, `manual_dial_not_allowed`, `campaign_not_allowed` | Check the configuration and permissions |
| 404 | `campaign_not_found` | The campaign does not exist or is inactive |
| 409 | `agent_offline` | Open the phone with `embed` |
| 409 | `agent_busy` | There is a call or a pending outcome |
| 409 | `no_call`, `not_dispo_pending`, `session_active`, `session_other_campaign`, `campaign_mode_unsupported` | The agent's state does not allow the action |
| 422 | `invalid_request`, `invalid_status`, `invalid_callback`, `status_not_callback` | Check the data sent |
| 429 | `too_many_requests` | Wait a few seconds |
