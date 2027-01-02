# Video call links

Your system asks Nora for a link for one customer and sends it however it likes: its own WhatsApp, email, SMS or a bot. The customer opens it on a phone or computer, **with nothing to install**, and enters the [Video assistance](/en/inbound/video) queue.

![The customer opens the link, waits and talks to the advisor](/img/en/video-enlace-celular.webp)

_The people in the screenshots are illustrations._

::: tip Just need to create one by hand?
No programming needed: do it [from the agent's console or the panel](/en/inbound/video#creating-a-link-for-a-customer).
:::

## How it works

1. Your system asks for the link with the customer's details.
2. Nora returns an address and your system sends it.
3. The customer opens it, agrees to be recorded and presses **Start video call**.
4. The agent receives the call with the details you sent and, if you gave a phone number, with the customer's record.
5. When it ends, Nora can [notify your system](#getting-a-notice-when-it-ends).

## Before you start

1. The video module must be [installed](/en/inbound/video#what-it-needs) and the campaign [enabled](/en/inbound/video#_1-enable-the-campaign).
2. The customer page must be reachable **from the Internet**. If your Nora is only visible on the internal network, whoever installs it must give it a public address.
3. The administrator [registers your system](/en/api/overview#registering-a-system) and allows it to create links:

```bash
bin/nora-engine agentapi client-video <id> on      # off removes it
```

## Operations

They use the [system token](/en/api/overview#getting-the-token).

| Method and path | What it does |
| --- | --- |
| `POST /api/v1/video/links` | Creates a link |
| `GET /api/v1/video/links/<id>` | Tells how it is going |
| `DELETE /api/v1/video/links/<id>` | Cancels it and ends the call if there is one |

## Creating a link

```bash
TOKEN=$(curl -s -X POST $NORA/api/v1/token -H "X-Nora-Client: $KEY" | jq -r .token)

curl -s -X POST "$NORA/api/v1/video/links" \
  -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  -d '{"campaign":"VIDEO","name":"María Torres","phone":"0987654321",
       "document":"0912345678","reason":"Personal loan",
       "reference":"SOL-2048","expires_in":1800}'
```

Response, with status `201`:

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

Send `url` to the customer and keep `id` to look it up later.

::: danger The address is given only once
Nora does not keep it. Anyone who has it can use it: send it only to that customer.
:::

| Field | Required | Detail |
| --- | --- | --- |
| `campaign` | Yes | A video-enabled campaign |
| `expires_in` | No | Seconds it is valid for. 3600 (one hour) if missing. From 60 to 2592000 (30 days) |
| `name`, `document`, `reason` | No | Name, ID number and reason. The agent sees them next to the video |
| `phone` | No | Phone number. With it, the call arrives with the customer's record: the one already in the campaign, or a new one |
| `reference` | No | Your own case number. It comes back in every response |
| `data` | No | Other details for the agent: `{"Plan":"Gold"}` |

## Single use

The link **is spent once an agent answered and the call ended well**. If there were no agents, the customer left early or the connection dropped, the same link can be used again until it expires.

If the customer reloads the page during the call, they can return to it.

## Checking how it is going

| `state` | Meaning |
| --- | --- |
| `PENDING` | The customer has not opened it yet |
| `OPENED` | It was opened, but there is no call |
| `WAITING` | Waiting for an agent |
| `INCALL` | Talking to an agent |
| `ENDED` | Already attended |
| `EXPIRED` | It expired |
| `CANCELLED` | You cancelled it |

`attention` holds the last call made with the link, or `null` if there was none:

| Field | What it is |
| --- | --- |
| `result` | `ATTENDED`, `NO_AGENTS`, `AFTER_HOURS`, `QUEUE_TIMEOUT` (waited too long), `ABANDONED` (the customer left) or `FAILED`. `null` while it lasts |
| `agent` | The agent's user |
| `started_at`, `attended_at`, `ended_at` | When they called, were answered and finished |
| `seconds` | Duration |
| `recorded` | Whether it was recorded |

All times are in **UTC**.

## Getting a notice when it ends

This way your system does not have to keep asking. The administrator says where to notify:

```bash
bin/nora-engine agentapi client-video-notify <id> https://crm.example.com/nora   # off removes it
```

The command shows a **signing key**. Keep it on your server.

When each video call ends, Nora sends a `POST` with `{"event":"video.ended","link":{…}}`, where `link` has the same fields as the lookup. It carries two headers:

| Header | Content |
| --- | --- |
| `X-Nora-Timestamp` | When it was sent, in seconds since 1970 |
| `X-Nora-Signature` | `sha256=` and the HMAC-SHA256 signature of `<timestamp>.<body>` with your key |

**Check the signature** before using the data, and answer right away with a 2xx status. Otherwise Nora tries again after 1, 5, 15, 60 and 180 minutes.

## Ready-made examples

The [plugin](/en/api/video-widget#downloading-the-plugin) has these in its `enlaces` folder:

| File | What it does |
| --- | --- |
| `crear-enlace.mjs`, `crear-enlace.php` | Ask for a link from Node or PHP |
| `recibir-aviso.mjs` | Receives the notice and checks its signature |

## If something fails

| HTTP | Error | What to do |
| --- | --- | --- |
| 401 | `invalid_token` | Request another token |
| 403 | `video_not_allowed` | The `client-video` permission is missing |
| 403 | `ip_not_allowed`, `https_required` | Check the allowed IP and use HTTPS |
| 404 | `link_not_found` | It does not exist or another system created it |
| 409 | `campaign_not_available` | The campaign does not have video enabled |
| 422 | `invalid_request` | Check the field named in `message` |
| 503 | `video_not_installed`, `video_unavailable` | The module is not installed or is stopped |
